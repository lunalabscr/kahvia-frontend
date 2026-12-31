import type { Language } from "@/i18n/translations";
import type {
  HomeHero,
  HomeSection,
  HomeSectionType,
  PostSummary,
  ProducerSummary,
  Season,
  ShopSettings,
} from "@/interfaces/home";
import type { MarketItem } from "@/interfaces/market";
import type { PointOfSale } from "@/interfaces/pos";
import type { Product } from "@/interfaces/product";
import { client } from "@/sanity/client";
import { COFFEE_FIELDS, MARKET_FIELDS, SEASON_QUERY } from "@/sanity/queries";
import { applySeason, currentSeason, type SeasonDocument } from "@/sanity/season";
import {
  SETTINGS_QUERY,
  withDefaults,
  type SettingsDocument,
} from "@/sanity/settings";

/** The page before anyone edits "Inicio" in the Studio. */
const DEFAULT_SECTIONS: HomeSectionType[] = [
  "featuredCoffeesSection",
  "shippingSection",
  "accessoriesSection",
  "businessSection",
  "producersSection",
  "aboutSection",
  "blogSection",
  "visitSection",
];

const HOME_QUERY = `{
  "page": *[_type == "homePage" && _id == "homePage-" + $lang][0]{
    hero,
    sections[]{
      ...,
      "itemIds": items[]._ref,
      "storySlug": story->slug.current
    }
  },
  "season": ${SEASON_QUERY},
  "featured": *[_type == "featuredCoffees" && _id == "featuredCoffees-" + $lang][0]{
    title, subtitle, "coffeeIds": coffees[]._ref
  },
  "settings": ${SETTINGS_QUERY},
  "coffees": *[_type == "product" && language == $lang && defined(slug.current)]
    | order(presentations[0].price asc){${COFFEE_FIELDS}},
  "accessories": *[_type == "equipment" && language == $lang && defined(slug.current)]
    | order(category asc, name asc){${MARKET_FIELDS}},
  "producers": *[_type == "producer" && language == $lang && defined(slug.current)]
    | order(name asc){_id, name, slug, location, mainImage},
  "posts": *[_type == "post" && language == $lang && defined(slug.current)]
    | order(publishedAt desc)[0...3]{_id, title, slug, image},
  "resellers": *[_type == "pointOfSale" && language == $lang && type != "coffee-shop"]
    | order(name asc){_id, name, address, city}
}`;

interface HomeDocument {
  page: { hero?: HomeHero; sections?: HomeSection[] } | null;
  season: SeasonDocument | null;
  featured: { title?: string; subtitle?: string; coffeeIds?: string[] } | null;
  settings: SettingsDocument | null;
  coffees: Product[];
  accessories: MarketItem[];
  producers: ProducerSummary[];
  posts: PostSummary[];
  resellers: Pick<PointOfSale, "_id" | "name" | "address" | "city">[];
}

export interface HomeData extends Omit<
  HomeDocument,
  "page" | "season" | "settings" | "featured"
> {
  hero: HomeHero;
  sections: HomeSection[];
  season: Season | null;
  featured: { title?: string; subtitle?: string };
  settings: ShopSettings;
}

/** The documents picked in the Studio, in that order; all of them when none is picked. */
export function pickInOrder<T extends { _id: string }>(
  items: T[],
  ids?: string[] | null,
): T[] {
  if (!ids?.length) return items;
  return ids.flatMap((id) => items.find((item) => item._id === id) ?? []);
}

export async function getHome(lang: Language): Promise<HomeData> {
  const { page, featured, ...data } = await client.fetch<HomeDocument>(
    HOME_QUERY,
    { lang },
  );
  const season = currentSeason(data.season);
  const sections = page?.sections?.length
    ? page.sections
    : DEFAULT_SECTIONS.map((_type): HomeSection => ({ _type }));

  return {
    ...data,
    hero: page?.hero ?? {},
    sections: sections.filter((section) => section.visible !== false),
    season,
    featured: featured ?? {},
    settings: withDefaults(data.settings, lang),
    coffees: applySeason(
      featured?.coffeeIds?.length
        ? pickInOrder(data.coffees, featured.coffeeIds)
        : // The seasonal coffee already opens the page.
          data.coffees.filter(({ _id }) => _id !== season?.coffee._id),
      season,
    ),
  };
}

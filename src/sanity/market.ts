import type { SeasonDocument } from "@/sanity/season";
import type { Kit } from "@/interfaces/kit";
import type { MarketCategory, MarketItem } from "@/interfaces/market";
import { MARKET_GROUPS, marketGroup } from "@/interfaces/market";
import { client } from "@/sanity/client";
import { KIT_ITEMS, MARKET_FIELDS, SEASON_QUERY } from "@/sanity/queries";
import { applySeason, currentSeason } from "@/sanity/season";

const MARKET_QUERY = `{
  "season": ${SEASON_QUERY},
  "items": *[_type in ["product", "equipment", "kit"] && language == $lang && defined(slug.current)]
    | order(name asc) {${MARKET_FIELDS}}
}`;

const KIT_QUERY = `*[_type == "kit" && slug.current == $slug && language == $lang][0]{
  _id, name, slug, price, description, coffeeDetail, image,
  "inStock": coalesce(inStock, true),
  ${KIT_ITEMS}
}`;

const groupIndex = (category: MarketCategory) =>
  MARKET_GROUPS.indexOf(marketGroup(category));

/** The seasonal coffee first, then by group, accessory type and name. */
function sortMarketItems(items: MarketItem[]): MarketItem[] {
  return [...items].sort(
    (a, b) =>
      Number(b.isSeasonal ?? false) - Number(a.isSeasonal ?? false) ||
      groupIndex(a.category) - groupIndex(b.category) ||
      a.category.localeCompare(b.category) ||
      a.name.localeCompare(b.name),
  );
}

export async function getMarketItems(lang: string): Promise<MarketItem[]> {
  const { items, season } = await client.fetch<{
    items: MarketItem[];
    season: SeasonDocument | null;
  }>(MARKET_QUERY, { lang });
  return sortMarketItems(applySeason(items, currentSeason(season)));
}

/** Up to three other products, the ones of the same group first. */
export async function getRelatedItems(
  lang: string,
  id: string,
  category: MarketCategory,
): Promise<MarketItem[]> {
  const items = await getMarketItems(lang);
  const isSameGroup = (item: MarketItem) =>
    marketGroup(item.category) === marketGroup(category);
  return items
    .filter((item) => item._id !== id)
    .sort((a, b) => Number(isSameGroup(b)) - Number(isSameGroup(a)))
    .slice(0, 3);
}

export function getKit(slug: string, lang: string): Promise<Kit | null> {
  return client.fetch<Kit | null>(KIT_QUERY, { slug, lang });
}

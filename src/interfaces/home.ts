import type { SanityImageSource } from "@sanity/image-url";
import type { Product } from "@/interfaces/product";

export type SeasonStatus = "soon" | "available" | "soldOut";

/** A seasonal coffee that should be on the site today. */
export interface Season {
  status: SeasonStatus;
  coffee: Product;
  availableFrom?: string;
  label?: string;
  text?: string;
}

export type PhotoWithAlt = SanityImageSource & { alt?: string };

export interface ShopSettings {
  place: string;
  region: string;
  mapsUrl: string;
  mainHours: string;
  otherHours: string;
  shippingDetail: string;
  roastDay?: string;
}

export interface ProducerSummary {
  _id: string;
  name: string;
  slug: { current: string };
  location?: string;
  mainImage?: PhotoWithAlt;
}

export interface PostSummary {
  _id: string;
  title: string;
  slug: { current: string };
  image?: SanityImageSource;
}

export type HomeSectionType =
  | "featuredCoffeesSection"
  | "shippingSection"
  | "accessoriesSection"
  | "businessSection"
  | "producersSection"
  | "aboutSection"
  | "blogSection"
  | "visitSection";

export interface HomeSection {
  _type: HomeSectionType;
  visible?: boolean;
  title?: string;
  subtitle?: string;
  text?: string;
  quote?: string;
  image?: PhotoWithAlt;
  itemIds?: string[];
  storySlug?: string;
}

export interface HomeHero {
  title?: string;
  text?: string;
  variant?: "video" | "photo" | "drawing";
  photo?: PhotoWithAlt | null;
  /** The drawing on the red. */
  image?: PhotoWithAlt | null;
  /** Address of the background video. */
  video?: string | null;
}

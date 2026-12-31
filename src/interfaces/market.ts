import type { SanityImageSource } from "@sanity/image-url";
import type { EquipmentCategory } from "@/interfaces/equipment";
import type { KitItem } from "@/interfaces/kit";

export type MarketCategory = "coffee" | "kit" | EquipmentCategory;

/** The store filters, in the order their products are listed. */
export const MARKET_GROUPS = ["coffee", "kits", "accessories"] as const;
export type MarketGroup = (typeof MARKET_GROUPS)[number];

export function marketGroup(category: MarketCategory): MarketGroup {
  if (category === "coffee") return "coffee";
  return category === "kit" ? "kits" : "accessories";
}

/**
 * The normalized shape `product`, `equipment` and `kit` documents are projected
 * into by the market GROQ query, so cards never branch on `_type` to read data.
 */
export interface MarketItem {
  _id: string;
  _type: "product" | "equipment" | "kit";
  name: string;
  slug: { current: string };
  image?: SanityImageSource;
  cutoutImage?: SanityImageSource;
  category: MarketCategory;
  price: number;
  detail?: string;
  tastingNotes?: string[];
  inStock: boolean;
  isSeasonal?: boolean;
  /** Only for kits. */
  items?: KitItem[];
}

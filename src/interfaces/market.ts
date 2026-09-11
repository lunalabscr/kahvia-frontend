import type { EquipmentCategory } from "@/interfaces/equipment";

/** Coffee bags and equipment share one catalog, keyed by these categories. */
export type MarketCategory = "coffee" | EquipmentCategory;

/** Also drives the filter pill order and the grid sort order. */
export const MARKET_CATEGORIES = ["coffee", "grinder", "scale"] as const;

/**
 * The normalized shape both `product` and `equipment` documents are projected
 * into by the market GROQ query, so cards never branch on `_type` to read data.
 */
export interface MarketItem {
  _id: string;
  _type: "product" | "equipment";
  name: string;
  slug: { current: string };
  image: any;
  category: MarketCategory;
  price: number;
  badge?: string;
  inStock: boolean;
}

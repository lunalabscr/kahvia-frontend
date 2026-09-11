import { client } from "@/sanity/client";
import { MARKET_CATEGORIES } from "@/interfaces/market";
import type { MarketItem } from "@/interfaces/market";

/**
 * Coffee (`product`) and gear (`equipment`) are normalized into one shape at the
 * source, so cards never branch on `_type` to read data. Coffee shows the price
 * of its first presentation, matching the home carousel card.
 */
export const MARKET_PROJECTION = `
  _id,
  _type,
  name,
  slug,
  image,
  _type == "product" => {
    "category": "coffee",
    "price": coalesce(presentations[0].price, price, 0),
    "badge": coalesce(producer, variety),
    "inStock": true
  },
  _type == "equipment" => {
    category,
    price,
    "badge": brand,
    "inStock": coalesce(inStock, true)
  }
`;

const MARKET_QUERY = `*[_type in ["product", "equipment"] && language == $lang && defined(slug.current)] | order(name asc) {${MARKET_PROJECTION}}`;

/** Sorts by category (pill order), then by name within a category. */
export function sortMarketItems(items: MarketItem[]): MarketItem[] {
  return [...items].sort(
    (a, b) =>
      MARKET_CATEGORIES.indexOf(a.category) -
        MARKET_CATEGORIES.indexOf(b.category) ||
      a.name.localeCompare(b.name),
  );
}

export async function getMarketItems(lang: string): Promise<MarketItem[]> {
  const items = await client.fetch<MarketItem[]>(MARKET_QUERY, { lang });
  return sortMarketItems(items ?? []);
}

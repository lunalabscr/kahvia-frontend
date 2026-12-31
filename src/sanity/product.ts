import type { Product } from "@/interfaces/product";
import type { Season } from "@/interfaces/home";
import { client } from "@/sanity/client";
import { COFFEE_FIELDS, SEASON_QUERY } from "@/sanity/queries";
import { currentSeason, type SeasonDocument } from "@/sanity/season";

// Filter by language: prices live on per-language documents, so picking the
// wrong one renders the wrong currency's number.
const PRODUCT_QUERY = `{
  "season": ${SEASON_QUERY},
  "product": *[_type == "product" && slug.current == $slug && language == $lang][0]{
    ${COFFEE_FIELDS}, body, images
  }
}`;

function isOnSale(product: Product, season: Season | null): boolean {
  return season?.coffee._id !== product._id || season.status === "available";
}

export async function getProduct(
  slug: string,
  lang: string,
): Promise<Product | null> {
  const { product, season } = await client.fetch<{
    product: Product | null;
    season: SeasonDocument | null;
  }>(PRODUCT_QUERY, { slug, lang });
  return (
    product && { ...product, inStock: isOnSale(product, currentSeason(season)) }
  );
}

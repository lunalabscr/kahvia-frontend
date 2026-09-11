import type { CartItem, CartLineType, CartOption } from "@/context/CartContext";
import type { Equipment } from "@/interfaces/equipment";
import type { MarketCategory } from "@/interfaces/market";
import type { Product } from "@/interfaces/product";
import type { Language, Translation } from "@/i18n/translations";

/**
 * Stable id for a cart line. Options are sorted by key so the id does not depend
 * on the order the caller happened to build them in, and the separators are `:`
 * and `|` because Sanity ids and weight strings both contain hyphens.
 */
export function buildLineId(
  type: CartLineType,
  productId: string,
  options: CartOption[],
): string {
  const suffix = [...options]
    .sort((a, b) => a.key.localeCompare(b.key))
    .map((option) => `${option.key}:${option.value}`)
    .join("|");
  return suffix ? `${type}:${productId}:${suffix}` : `${type}:${productId}`;
}

/**
 * Option values are stored as translation keys and resolved at render time, so a
 * cart filled in one language still reads correctly after a language switch.
 * Falls back to the raw value for anything the dictionary doesn't cover (e.g. a
 * `340g` presentation added in Sanity).
 */
export function formatOptionValue(
  t: Translation,
  key: string,
  value: string,
): string {
  const table = (
    t.product.values as Record<string, Record<string, string> | undefined>
  )[key];
  return table?.[value] ?? value;
}

export function formatOptions(
  t: Translation,
  options: CartOption[],
  separator = ", ",
): string {
  return options
    .map((option) => formatOptionValue(t, option.key, option.value))
    .join(separator);
}

export interface AddToCartInput {
  type: CartLineType;
  productId: string;
  name: string;
  slug: string;
  image?: unknown;
  category: MarketCategory;
  options?: CartOption[];
  price: number;
  quantity?: number;
}

export function coffeeLine(
  product: Product,
  selection: { amount: string; roast: string; grind: string },
  price: number,
  quantity = 1,
): AddToCartInput {
  return {
    type: "product",
    productId: product._id,
    name: product.name,
    slug: product.slug?.current ?? "",
    image: product.image,
    category: "coffee",
    options: [
      { key: "amount", value: selection.amount },
      { key: "roast", value: selection.roast },
      { key: "grind", value: selection.grind },
    ],
    price,
    quantity,
  };
}

export function equipmentLine(
  equipment: Equipment,
  quantity = 1,
): AddToCartInput {
  return {
    type: "equipment",
    productId: equipment._id,
    name: equipment.name,
    slug: equipment.slug?.current ?? "",
    image: equipment.image,
    category: equipment.category,
    options: [],
    price: equipment.price,
    quantity,
  };
}

/** GA4 ecommerce item payload, shared by add_to_cart / view_cart / begin_checkout. */
export function toGa4Item(item: CartItem) {
  const variant = item.options.map((option) => option.value).join(" | ");
  return {
    item_id: item.productId,
    item_name: item.name,
    item_category: item.category,
    price: item.price,
    quantity: item.quantity,
    ...(variant ? { item_variant: variant } : {}),
  };
}

/** The currency to report to GA4 / format with, derived from the cart's own lines. */
export function cartCurrency(
  items: CartItem[],
  fallback: Language,
): "CRC" | "USD" {
  const language = items[0]?.language ?? fallback;
  return language === "es" ? "CRC" : "USD";
}

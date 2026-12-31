import type { CartItem, CartLineType, CartOption } from "@/context/CartContext";
import type { Equipment } from "@/interfaces/equipment";
import type { MarketCategory } from "@/interfaces/market";
import type { Kit } from "@/interfaces/kit";
import type { Product } from "@/interfaces/product";
import type { Language, Translation } from "@/i18n/translations";
import { formatWeight } from "@/lib/coffee";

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
 * Falls back to the raw value for anything the dictionary doesn't cover.
 */
function formatOptionValue(t: Translation, { key, value }: CartOption): string {
  if (key === "amount") return formatWeight(value);
  const table = (
    t.product.cartValues as Record<string, Record<string, string> | undefined>
  )[key];
  return table?.[value] ?? value;
}

/** "500 g, tueste medio, grano entero" */
export function formatOptions(t: Translation, options: CartOption[]): string {
  return options.map((option) => formatOptionValue(t, option)).join(", ");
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
    image: product.cutoutImage ?? product.image,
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

/** Accessories have no options, so a store card can add them directly. */
export function equipmentLine(
  equipment: Pick<Equipment, "_id" | "name" | "slug" | "image" | "price"> & {
    category: MarketCategory;
  },
): AddToCartInput {
  return {
    type: "equipment",
    productId: equipment._id,
    name: equipment.name,
    slug: equipment.slug.current,
    image: equipment.image,
    category: equipment.category,
    price: equipment.price,
  };
}

export function kitLine(kit: Kit, roast?: string): AddToCartInput {
  const [firstItem] = kit.items;
  return {
    type: "kit",
    productId: kit._id,
    name: kit.name,
    slug: kit.slug.current,
    image: kit.image ?? firstItem?.image,
    category: "kit",
    options: roast ? [{ key: "roast", value: roast }] : [],
    price: kit.price,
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

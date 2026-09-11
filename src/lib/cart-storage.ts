import type { CartItem, CartOption } from "@/context/CartContext";
import { buildLineId } from "@/lib/cart";
import type { Language } from "@/i18n/translations";
import type { MarketCategory } from "@/interfaces/market";

export const CART_STORAGE_KEY = "dos-tazas-cart-v2";
export const LEGACY_CART_STORAGE_KEY = "dos-tazas-cart";
export const CART_SCHEMA_VERSION = 2;

interface CartEnvelope {
  version: number;
  items: CartItem[];
}

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.productId === "string" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    typeof item.quantity === "number" &&
    item.quantity > 0 &&
    Array.isArray(item.options)
  );
}

/**
 * Converts a pre-v2 cart line — `{ product, amount, roast, grind, price, quantity }`
 * — into the generic shape. The id is re-derived rather than reused so a migrated
 * line still dedupes against the same variant added afterwards, and the price's
 * language is stamped from the current UI so the migration itself changes nothing
 * about how the cart renders.
 */
function migrateLegacyItem(value: unknown, language: Language): CartItem | null {
  if (!value || typeof value !== "object") return null;
  const legacy = value as Record<string, any>;
  const product = legacy.product;
  if (!product || typeof product._id !== "string") return null;

  const options: CartOption[] = [];
  if (legacy.amount) options.push({ key: "amount", value: String(legacy.amount) });
  if (legacy.roast) options.push({ key: "roast", value: String(legacy.roast) });
  if (legacy.grind) options.push({ key: "grind", value: String(legacy.grind) });

  return {
    id: buildLineId("product", product._id, options),
    type: "product",
    productId: product._id,
    name: typeof product.name === "string" ? product.name : "",
    slug: product.slug?.current ?? "",
    image: product.image ?? null,
    category: "coffee" as MarketCategory,
    options,
    price: typeof legacy.price === "number" ? legacy.price : 0,
    quantity:
      typeof legacy.quantity === "number" && legacy.quantity > 0
        ? legacy.quantity
        : 1,
    language,
  };
}

function readJson(key: string): unknown {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error(`Failed to parse ${key} from localStorage`, error);
    localStorage.removeItem(key);
    return null;
  }
}

export function loadCart(language: Language): CartItem[] {
  if (typeof window === "undefined") return [];

  const current = readJson(CART_STORAGE_KEY) as CartEnvelope | null;
  if (current && Array.isArray(current.items)) {
    return current.items.filter(isCartItem);
  }

  // Fall back to a cart saved before the generic shape existed.
  const legacy = readJson(LEGACY_CART_STORAGE_KEY);
  if (Array.isArray(legacy)) {
    const migrated = legacy
      .map((item) => migrateLegacyItem(item, language))
      .filter((item): item is CartItem => item !== null);
    localStorage.removeItem(LEGACY_CART_STORAGE_KEY);
    return migrated;
  }

  return [];
}

export function saveCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  const envelope: CartEnvelope = { version: CART_SCHEMA_VERSION, items };
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(envelope));
}

export function clearStoredCart() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CART_STORAGE_KEY);
}

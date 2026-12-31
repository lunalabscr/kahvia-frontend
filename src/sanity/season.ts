import type { Season, SeasonStatus } from "@/interfaces/home";
import type { MarketItem } from "@/interfaces/market";
import type { Product } from "@/interfaces/product";

export interface SeasonDocument extends Omit<Season, "status" | "coffee"> {
  status?: SeasonStatus | "hidden";
  coffee?: Product;
  hideAfter?: string;
}

/** Today in Costa Rica as YYYY-MM-DD, the format of a Sanity date field. */
export function costaRicaToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Costa_Rica",
  }).format(now);
}

/** The seasonal coffee to show today, or null when the usual hero should open the page. */
export function currentSeason(
  document: SeasonDocument | null,
  today = costaRicaToday(),
): Season | null {
  if (!document?.coffee || !document.status || document.status === "hidden") {
    return null;
  }
  if (document.hideAfter && today > document.hideAfter) return null;
  return { ...document, status: document.status, coffee: document.coffee };
}

type Sellable = Pick<MarketItem | Product, "_id" | "inStock">;

/**
 * Keeps the store consistent with the seasonal coffee: a lot that is coming soon
 * is not listed yet, and one that ran out is listed as sold out.
 */
export function applySeason<T extends Sellable>(
  items: T[],
  season: Season | null,
): (T & { isSeasonal?: boolean })[] {
  if (!season) return items;
  return items
    .filter((item) => season.status !== "soon" || item._id !== season.coffee._id)
    .map((item) =>
      item._id === season.coffee._id
        ? { ...item, isSeasonal: true, inStock: season.status === "available" }
        : item,
    );
}

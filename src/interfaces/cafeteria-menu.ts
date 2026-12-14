import type { Language } from "@/i18n/translations";

export type LocalizedText = Record<Language, string>;

/** One drink or dish as printed on the cafeteria menu. Prices are in colones. */
export interface CafeteriaMenuItem {
  name: string;
  /** Size this price is for, when the category mixes sizes (e.g. "6oz"). */
  size?: string;
  price: number;
  ingredients?: string[];
  isVegetarian?: boolean;
}

export interface CafeteriaMenuCategory {
  id: string;
  title: LocalizedText;
  /** Size shared by every item in the category (e.g. "12oz"). */
  size?: string;
  items: CafeteriaMenuItem[];
}

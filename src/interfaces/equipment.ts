import type { SanityImageSource } from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/react";

export type EquipmentCategory =
  | "grinder"
  | "scale"
  | "brewer"
  | "kettle"
  | "filter"
  | "drinkware"
  | "other";

export interface EquipmentSpec {
  _key?: string;
  label: string;
  value: string;
}

export interface Equipment {
  _id: string;
  language: "en" | "es";
  name: string;
  slug: { current: string };
  category: EquipmentCategory;
  summary?: string;
  brand?: string;
  price: number;
  inStock?: boolean;
  image: SanityImageSource;
  images?: SanityImageSource[];
  body?: PortableTextBlock[];
  specs?: EquipmentSpec[];
}

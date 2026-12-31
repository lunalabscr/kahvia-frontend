import type { SanityImageSource } from "@sanity/image-url";

export interface KitItem {
  _id: string;
  _type: "product" | "equipment";
  name: string;
  image?: SanityImageSource;
  cutoutImage?: SanityImageSource;
}

export interface Kit {
  _id: string;
  name: string;
  slug: { current: string };
  price: number;
  inStock: boolean;
  description: string;
  coffeeDetail?: string;
  image?: SanityImageSource;
  items: KitItem[];
}

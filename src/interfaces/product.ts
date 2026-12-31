import type { SanityImageSource } from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/react";

export interface Presentation {
  weight: string;
  price: number;
  _key?: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: { current: string };
  price?: number; // Kept as optional fallback
  presentations?: Presentation[];
  image?: SanityImageSource;
  /** The bag alone on a transparent background; looks better than `image` on color. */
  cutoutImage?: SanityImageSource;
  images?: SanityImageSource[];
  tastingNotes?: string[];
  origin?: string;
  variety?: string;
  process?: string;
  roastLevel?: string;
  producer?: string;
  altitude?: string;
  body?: PortableTextBlock[];
  /** Not a Sanity field: false while a seasonal lot is coming soon or sold out. */
  inStock?: boolean;
}

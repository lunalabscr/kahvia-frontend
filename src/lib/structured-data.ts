import type { SanityImageSource } from "@sanity/image-url";
import type { Language } from "@/i18n/translations";
import { WHATSAPP_NUMBER } from "@/lib/contact";
import { formatWeight } from "@/lib/coffee";
import { urlFor } from "@/sanity/image";

const SITE_URL = "https://www.cafedostazas.com";
const CAFE_ID = `${SITE_URL}/#cafe`;

/**
 * The cafe as Google reads it. The hours repeat the ones in the Studio
 * ("Horario y envíos"), which are free text: change both together.
 */
export function cafeSchema(language: Language) {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": CAFE_ID,
    name: "Café Dos Tazas",
    url: `${SITE_URL}/${language}`,
    image: `${SITE_URL}/og.jpg`,
    telephone: WHATSAPP_NUMBER,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plaza Ficus, Florencia",
      addressLocality: "San Carlos",
      addressRegion: "Alajuela",
      addressCountry: "CR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "16:00",
      },
    ],
    menu: `${SITE_URL}/${language}/menu`,
    sameAs: [
      "https://www.instagram.com/dostazascafe/",
      "https://www.facebook.com/profile.php?id=61588219114974",
    ],
  };
}

interface ProductSchemaInput {
  name: string;
  /** The manufacturer; Dos Tazas when empty. */
  brand?: string;
  path: string;
  image?: SanityImageSource;
  language: Language;
  inStock: boolean;
  offers: { weight?: string; price?: number }[];
}

/** Null without a photo or a price, because Google rejects such products. */
export function productSchema({
  name,
  brand = "Dos Tazas",
  path,
  image,
  language,
  inStock,
  offers,
}: ProductSchemaInput) {
  const priced = offers.filter(({ price }) => price);
  if (!image || priced.length === 0) return null;

  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    url,
    image: urlFor(image).width(1200).url(),
    brand: { "@type": "Brand", name: brand },
    offers: priced.map(({ weight, price }) => ({
      "@type": "Offer",
      ...(weight && { name: formatWeight(weight) }),
      price,
      // The price comes from the document of this language; see formatPrice.
      priceCurrency: language === "es" ? "CRC" : "USD",
      availability: `https://schema.org/${inStock ? "InStock" : "OutOfStock"}`,
      url,
      seller: { "@id": CAFE_ID },
    })),
  };
}

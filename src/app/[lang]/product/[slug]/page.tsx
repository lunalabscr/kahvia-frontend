import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import CoffeeView from "@/components/store/CoffeeView";
import { translations, type Language } from "@/i18n/translations";
import { formatPrice } from "@/lib/format";
import { productSchema } from "@/lib/structured-data";
import { urlFor } from "@/sanity/image";
import { getRelatedItems } from "@/sanity/market";
import { getProduct } from "@/sanity/product";
import { getSettings } from "@/sanity/settings";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const product = await getProduct(slug, lang);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  const language: Language = lang === "en" ? "en" : "es";
  // Coffee is priced per presentation; `price` is only a legacy fallback.
  const price = product.presentations?.[0]?.price ?? product.price;
  const description = price
    ? translations[language].product.metaDescription
        .replace("{name}", product.name)
        .replace("{price}", formatPrice(price, language))
    : `${product.name} | Café Dos Tazas`;

  return {
    title: `${product.name} | Dos Tazas`,
    description,
    alternates: {
      // No `languages`: each language has its own slug, so the other one 404s.
      canonical: `/${lang}/product/${slug}`,
    },
    openGraph: {
      title: `${product.name} | Dos Tazas`,
      description,
      type: "website",
      url: `/${lang}/product/${slug}`,
      locale: lang,
      siteName: "Café Dos Tazas",
      images: product.image
        ? [urlFor(product.image).width(1200).height(630).url()]
        : ["/og.jpg"],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { lang, slug } = await params;
  const coffee = await getProduct(slug, lang);
  if (!coffee) notFound();

  const [settings, relatedItems] = await Promise.all([
    getSettings(lang === "en" ? "en" : "es"),
    getRelatedItems(lang, coffee._id, "coffee"),
  ]);

  const schema = productSchema({
    name: coffee.name,
    path: `/${lang}/product/${slug}`,
    image: coffee.image ?? coffee.cutoutImage,
    language: lang === "en" ? "en" : "es",
    inStock: coffee.inStock ?? true,
    offers: coffee.presentations?.length
      ? coffee.presentations
      : [{ price: coffee.price }],
  });

  return (
    <>
      {schema && <JsonLd data={schema} />}
      <CoffeeView
        coffee={coffee}
        settings={settings}
        relatedItems={relatedItems}
      />
    </>
  );
}

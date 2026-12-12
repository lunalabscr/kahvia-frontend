import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { translations, type Language } from "@/i18n/translations";
import { formatPrice } from "@/lib/format";
import ProductView from "@/components/ProductView";
import Link from "next/link";

import type { Metadata } from "next";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

async function getProduct(slug: string, lang: string) {
  // Filter by language: prices live on per-language documents, so picking the
  // wrong one renders the wrong currency's number.
  const productQuery = `*[_type == "product" && slug.current == $slug && language == $lang][0]`;
  return client.fetch(productQuery, { slug, lang });
}

async function getRelatedProducts(productId: string, lang: string) {
  const relatedQuery = `*[_type == "product" && _id != $id && language == $lang][0...4]{
    _id,
    name,
    price,
    presentations,
    variety,
    image,
    slug
}`;
  return client.fetch(relatedQuery, { id: productId, lang });
}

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
        : ["/logo-seo.svg"],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { lang, slug } = await params;
  const product = await getProduct(slug, lang);
  const t = translations[lang as "en" | "es"] || translations.en;

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center font-gotham bg-[#f6e7d2] text-[#791216]">
        {t.product.notFound}{" "}
        <Link
          href={`/${lang}/market`}
          className="text-[#b82324] hover:text-primary-700 underline mt-4 font-bold"
        >
          {t.cart.returnShop}
        </Link>
      </div>
    );
  }

  const relatedProducts = await getRelatedProducts(product._id, lang);

  return <ProductView product={product} relatedProducts={relatedProducts} />;
}

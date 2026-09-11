import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { translations } from "@/i18n/translations";
import EquipmentView from "@/components/EquipmentView";
import { MARKET_PROJECTION, sortMarketItems } from "@/sanity/market";
import type { Equipment } from "@/interfaces/equipment";
import type { MarketItem } from "@/interfaces/market";
import Link from "next/link";

import type { Metadata } from "next";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

async function getEquipment(slug: string, lang: string): Promise<Equipment | null> {
  const query = `*[_type == "equipment" && slug.current == $slug && language == $lang][0]`;
  try {
    return await client.fetch(query, { slug, lang });
  } catch (error) {
    console.error("Failed to fetch equipment:", error);
    return null;
  }
}

async function getRelatedEquipment(
  id: string,
  category: string,
  lang: string,
): Promise<MarketItem[]> {
  const query = `*[_type == "equipment" && language == $lang && category == $category && _id != $id][0...4]{${MARKET_PROJECTION}}`;
  try {
    const items = await client.fetch<MarketItem[]>(query, { id, category, lang });
    return sortMarketItems(items ?? []);
  } catch (error) {
    console.error("Failed to fetch related equipment:", error);
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const equipment = await getEquipment(slug, lang);
  const t = translations[lang as "en" | "es"] || translations.en;

  if (!equipment) {
    return { title: t.equipment.notFound };
  }

  const description = `${equipment.brand ? `${equipment.brand} ` : ""}${equipment.name} — ${t.market.title}`;

  return {
    title: `${equipment.name} | Dos Tazas`,
    description,
    alternates: {
      canonical: `/${lang}/equipment/${slug}`,
      languages: {
        en: `/en/equipment/${slug}`,
        es: `/es/equipment/${slug}`,
      },
    },
    openGraph: {
      title: `${equipment.name} | Dos Tazas`,
      description,
      type: "website",
      url: `/${lang}/equipment/${slug}`,
      locale: lang,
      siteName: "Café Dos Tazas",
      images: equipment.image
        ? [urlFor(equipment.image).width(1200).height(630).url()]
        : ["/logo-seo.svg"],
    },
  };
}

export default async function EquipmentPage({ params }: Props) {
  const { lang, slug } = await params;
  const equipment = await getEquipment(slug, lang);
  const t = translations[lang as "en" | "es"] || translations.en;

  if (!equipment) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center font-gotham bg-[#f6e7d2] text-[#791216]">
        {t.equipment.notFound}{" "}
        <Link
          href={`/${lang}/market`}
          className="text-[#b82324] hover:text-[#791216] underline mt-4 font-bold"
        >
          {t.equipment.backHome}
        </Link>
      </div>
    );
  }

  const relatedItems = await getRelatedEquipment(
    equipment._id,
    equipment.category,
    lang,
  );

  return <EquipmentView equipment={equipment} relatedItems={relatedItems} />;
}

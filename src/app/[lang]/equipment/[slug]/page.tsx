import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import EquipmentView from "@/components/store/EquipmentView";
import { translations, type Language } from "@/i18n/translations";
import type { Equipment } from "@/interfaces/equipment";
import { formatPrice } from "@/lib/format";
import { productSchema } from "@/lib/structured-data";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { getRelatedItems } from "@/sanity/market";
import { getSettings } from "@/sanity/settings";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

async function getEquipment(
  slug: string,
  lang: string,
): Promise<Equipment | null> {
  const query = `*[_type == "equipment" && slug.current == $slug && language == $lang][0]`;
  return client.fetch<Equipment | null>(query, { slug, lang });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const equipment = await getEquipment(slug, lang);
  const t = translations[lang as "en" | "es"] || translations.en;

  if (!equipment) {
    return { title: t.notFound.title };
  }

  const language: Language = lang === "en" ? "en" : "es";
  const description = t.equipment.metaDescription
    .replace("{name}", equipment.name)
    .replace("{price}", formatPrice(equipment.price, language));

  return {
    title: `${equipment.name} | Dos Tazas`,
    description,
    alternates: {
      // No `languages`: each language has its own slug, so the other one 404s.
      canonical: `/${lang}/equipment/${slug}`,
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
        : ["/og.jpg"],
    },
  };
}

export default async function EquipmentPage({ params }: Props) {
  const { lang, slug } = await params;
  const equipment = await getEquipment(slug, lang);
  if (!equipment) notFound();

  const [settings, relatedItems] = await Promise.all([
    getSettings(lang === "en" ? "en" : "es"),
    getRelatedItems(lang, equipment._id, equipment.category),
  ]);

  const schema = productSchema({
    name: equipment.name,
    brand: equipment.brand,
    path: `/${lang}/equipment/${slug}`,
    image: equipment.image,
    language: lang === "en" ? "en" : "es",
    inStock: equipment.inStock ?? true,
    offers: [{ price: equipment.price }],
  });

  return (
    <>
      {schema && <JsonLd data={schema} />}
      <EquipmentView
        equipment={equipment}
        settings={settings}
        relatedItems={relatedItems}
      />
    </>
  );
}

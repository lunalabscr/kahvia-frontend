import { client } from "@/sanity/client";
import { translations } from "@/i18n/translations";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import LocationsList from "@/components/sanity/LocationsList";
import type { PointOfSale } from "@/interfaces/pos";

type Props = {
  params: Promise<{ lang: string }>;
};

async function getInitialLocations(lang: string): Promise<PointOfSale[]> {
  const LOCATIONS_QUERY = `*[_type == "pointOfSale" && language == $lang] {
    _id,
    language,
    name,
    slug,
    type,
    description,
    address,
    city,
    googleMapsUrl,
    phone,
    website,
    "imageUrl": image.asset->url
  }`;
  return client.fetch(LOCATIONS_QUERY, { lang });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang as "en" | "es"] || translations.en;

  return {
    title: `${t.locations.title} | Dos Tazas`,
    description: t.locations.subtitle,
  };
}

export default async function LocationsPage({ params }: Props) {
  const { lang } = await params;
  const initialLocations = await getInitialLocations(lang);
  const t = translations[lang as "en" | "es"] || translations.en;

  return (
    <>
      <PageHeader title={t.locations.title} subtitle={t.locations.subtitle} />
      <div className="px-page pb-section pt-6">
        <LocationsList initialLocations={initialLocations} />
      </div>
    </>
  );
}

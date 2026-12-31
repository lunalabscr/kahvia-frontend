import type { Metadata } from "next";
import ProducerCard from "@/components/sanity/ProducerCard";
import PageHeader from "@/components/ui/PageHeader";
import { getTranslation, translations } from "@/i18n/translations";
import type { ProducerSummary } from "@/interfaces/home";
import { client } from "@/sanity/client";

type Props = {
  params: Promise<{ lang: string }>;
};

async function getProducers(lang: string): Promise<ProducerSummary[]> {
  const query = `*[_type == "producer" && language == $lang && defined(slug.current)]
    | order(name asc){_id, name, location, mainImage, slug}`;
  return client.fetch<ProducerSummary[]>(query, { lang });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang as "en" | "es"] || translations.en;

  return {
    title: `${t.producers.title} | Dos Tazas`,
    description: t.producers.subtitle,
    alternates: {
      canonical: `/${lang}/producers`,
      languages: {
        en: `/en/producers`,
        es: `/es/producers`,
      },
    },
    openGraph: {
      title: `${t.producers.title} | Dos Tazas`,
      description: t.producers.subtitle,
      type: "website",
      url: `/${lang}/producers`,
      locale: lang,
      siteName: "Café Dos Tazas",
      images: ["/logo-seo.svg"],
    },
  };
}

export default async function ProducersPage({ params }: Props) {
  const { lang } = await params;
  const producers = await getProducers(lang);
  const t = getTranslation(lang);

  return (
    <>
      <PageHeader title={t.producers.title} subtitle={t.producers.subtitle} />
      <div className="px-page pb-section grid gap-[clamp(12px,1.6vw,24px)] pt-6 desk:grid-cols-[repeat(auto-fill,minmax(320px,1fr))]">
        {producers.length === 0 && (
          <p className="text-[18px]">{t.producers.notFound}</p>
        )}
        {producers.map((producer) => (
          <ProducerCard
            key={producer._id}
            producer={producer}
            language={lang === "en" ? "en" : "es"}
          />
        ))}
      </div>
    </>
  );
}

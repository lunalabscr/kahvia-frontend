import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { PortableTextBlock } from "@portabletext/react";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import ProducerGallery from "@/components/sanity/ProducerGallery";
import RichText from "@/components/ui/RichText";
import { getTranslation, translations } from "@/i18n/translations";
import type { ProducerSummary } from "@/interfaces/home";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

interface Producer extends ProducerSummary {
  about?: PortableTextBlock[];
  dosTazasRelationship?: PortableTextBlock[];
  gallery?: React.ComponentProps<typeof ProducerGallery>["images"];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[] | string;
  };
}

async function getProducer(
  slug: string,
  lang: string,
): Promise<Producer | null> {
  const query = `*[_type == "producer" && slug.current == $slug && language == $lang][0]`;
  return client.fetch<Producer | null>(query, { slug, lang });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const producer = await getProducer(slug, lang);

  if (!producer) {
    return {
      title: getTranslation(lang).notFound.title,
    };
  }

  const t = translations[lang as "en" | "es"] || translations.en;
  const regularKeywords = t.home.seo.keywords;

  const seoKeywords = producer.seo?.keywords;
  const itemKeywords = Array.isArray(seoKeywords)
    ? seoKeywords.join(", ")
    : seoKeywords || "";

  const combinedKeywords = [itemKeywords, regularKeywords]
    .filter(Boolean)
    .join(", ");

  const metaTitle = producer.seo?.metaTitle || `${producer.name} | Dos Tazas`;
  const metaDescription =
    producer.seo?.metaDescription ||
    t.producers.metaDescription.replace("{name}", producer.name);

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: combinedKeywords,
    alternates: {
      canonical: `/${lang}/producer/${slug}`,
      languages: {
        en: `/en/producer/${slug}`,
        es: `/es/producer/${slug}`,
      },
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      type: "article",
      url: `/${lang}/producer/${slug}`,
      locale: lang,
      siteName: "Café Dos Tazas",
      images: producer.mainImage
        ? [
            {
              url: urlFor(producer.mainImage).width(1200).height(630).url(),
              width: 1200,
              height: 630,
              alt: producer.name,
            },
          ]
        : [
            {
              url: "/logo-seo.svg",
              width: 1200,
              height: 630,
              alt: "Café Dos Tazas",
            },
          ],
    },
  };
}

export default async function ProducerPage({ params }: Props) {
  const { lang, slug } = await params;
  const producer = await getProducer(slug, lang);
  if (!producer) notFound();

  const t = getTranslation(lang);
  const { name, location, mainImage, about, dosTazasRelationship, gallery } =
    producer;

  return (
    <>
      <SiteHeader>
        <div className="grid desk:grid-cols-2">
          <div className="px-page flex flex-col justify-center py-[clamp(20px,2.6vw,40px)]">
            <h1 className="text-[clamp(34px,3.2vw,48px)] leading-[1.04] font-bold text-balance">
              {name}
            </h1>
            {location && (
              <p className="mt-4 text-[clamp(18px,1.4vw,21px)]">{location}</p>
            )}
          </div>
          {mainImage && (
            <div className="relative min-h-[clamp(300px,25vw,380px)]">
              <Image
                src={urlFor(mainImage).width(1400).url()}
                alt={mainImage.alt || name}
                fill
                priority
                sizes="(min-width: 860px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </SiteHeader>
      <article className="px-page pb-section pt-5">
        <Link href={`/${lang}/producers`} className="text-link text-[17px]">
          <ArrowLeft size={19} aria-hidden />
          {t.producers.seeAll}
        </Link>
        <div className="mt-7 grid items-start gap-[clamp(28px,4.4vw,72px)] desk:grid-cols-[1.3fr_1fr]">
          {about && <RichText value={about} />}
          {dosTazasRelationship && (
            <div className="rounded-panel bg-dt-cream p-[clamp(24px,3vw,48px)]">
              <h2 className="mb-4 text-[clamp(22px,2vw,28px)] leading-tight font-bold">
                {t.producers.relationship.replace("{name}", name)}
              </h2>
              <RichText value={dosTazasRelationship} />
            </div>
          )}
        </div>
        {gallery && gallery.length > 0 && (
          <section className="pt-section">
            <h2 className="font-titan text-[clamp(28px,2.4vw,36px)] leading-[1.04]">
              {t.producers.gallery}
            </h2>
            <ProducerGallery images={gallery} />
          </section>
        )}
      </article>
    </>
  );
}

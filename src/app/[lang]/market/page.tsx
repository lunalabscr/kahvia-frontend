import type { Metadata } from "next";
import Image from "next/image";
import moka from "@/assets/images/home/moka.svg";
import StoreGrid from "@/components/store/StoreGrid";
import PageHeader from "@/components/ui/PageHeader";
import { getTranslation, translations } from "@/i18n/translations";
import { getMarketItems } from "@/sanity/market";

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang as "en" | "es"] || translations.en;

  return {
    title: `${t.market.title} | Dos Tazas`,
    description: t.market.subtitle,
    alternates: {
      canonical: `/${lang}/market`,
      languages: {
        en: `/en/market`,
        es: `/es/market`,
      },
    },
    openGraph: {
      title: `${t.market.title} | Dos Tazas`,
      description: t.market.subtitle,
      type: "website",
      url: `/${lang}/market`,
      locale: lang,
      siteName: "Café Dos Tazas",
      images: ["/logo-seo.svg"],
    },
  };
}

export default async function MarketPage({ params }: Props) {
  const { lang } = await params;
  const items = await getMarketItems(lang);
  const t = getTranslation(lang);

  return (
    <>
      <PageHeader
        title={t.market.title}
        subtitle={t.market.subtitle}
        art={
          <Image
            src={moka}
            alt=""
            className="absolute right-[clamp(16px,7vw,120px)] bottom-[clamp(20px,2vw,30px)] h-[92px] w-auto rotate-[7deg] desk:h-[clamp(110px,10vw,140px)]"
          />
        }
      />
      <StoreGrid items={items} />
    </>
  );
}

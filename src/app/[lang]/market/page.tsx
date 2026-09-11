import { translations } from "@/i18n/translations";
import type { Metadata } from "next";
import MarketList from "@/components/sanity/MarketList";
import PostDecoration from "@/components/PostDecoration";
import { getMarketItems } from "@/sanity/market";

type Props = {
  params: Promise<{ lang: string }>;
};

// The catalog is the highest-traffic Sanity query on the site; a short window
// keeps it from hitting the API on every single request.
export const revalidate = 300;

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
  const t = translations[lang as "en" | "es"] || translations.en;

  return (
    <div className="bg-[#ebdcc7] min-h-screen pt-32 pb-20 relative overflow-hidden font-gotham">
      <PostDecoration />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <header className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-titan font-bold mb-4 text-[#b82324]">
            {t.market.title}
          </h1>
          <p className="text-lg text-[#791216] max-w-2xl mx-auto font-gotham">
            {t.market.subtitle}
          </p>
        </header>

        <MarketList initialItems={items} />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import About from "@/components/home/About";
import Accessories from "@/components/home/Accessories";
import Blog from "@/components/home/Blog";
import Business from "@/components/home/Business";
import DefaultHero from "@/components/home/DefaultHero";
import FeaturedCoffees from "@/components/home/FeaturedCoffees";
import Producers from "@/components/home/Producers";
import ScrollCue from "@/components/home/ScrollCue";
import SeasonFacts from "@/components/home/SeasonFacts";
import SeasonalHero from "@/components/home/SeasonalHero";
import Visit from "@/components/home/Visit";
import JsonLd from "@/components/JsonLd";
import SiteHeader from "@/components/SiteHeader";
import ShippingInfo from "@/components/ui/ShippingInfo";
import {
  getTranslation,
  translations,
  type Language,
} from "@/i18n/translations";
import type { HomeSection } from "@/interfaces/home";
import { cafeSchema } from "@/lib/structured-data";
import { getHome, pickInOrder, type HomeData } from "@/sanity/home";

type Props = {
  params: Promise<{ lang: "en" | "es" }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang] || translations.en;

  return {
    title: t.home.seo.title,
    description: t.home.seo.description,
    keywords: t.home.seo.keywords,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: "/en",
        es: "/es",
        "x-default": "/es",
      },
    },
    icons: "/favicon.svg",
    openGraph: {
      title: t.home.seo.title,
      description: t.home.seo.description,
      locale: lang,
      type: "website",
      url: `/${lang}`,
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: "Café Dos Tazas",
        },
      ],
    },
  };
}

function Section({
  section,
  data,
  language,
}: {
  section: HomeSection;
  data: HomeData;
  language: Language;
}) {
  const t = getTranslation(language);
  const shared = { section, language, t };

  switch (section._type) {
    case "featuredCoffeesSection":
      return <FeaturedCoffees coffees={data.coffees} {...data.featured} />;
    case "shippingSection":
      return (
        <section
          aria-label={t.shipping.label}
          className="px-page pt-[clamp(28px,2.4vw,36px)]"
        >
          <ShippingInfo
            settings={data.settings}
            t={t}
            className="flex flex-wrap *:flex-[1_1_260px] gap-x-9 gap-y-5 border-y-2 border-dt-espresso py-[26px]"
          />
        </section>
      );
    case "accessoriesSection":
      return (
        <Accessories
          items={pickInOrder(data.accessories, section.itemIds)}
          title={section.title}
          subtitle={section.subtitle}
        />
      );
    case "businessSection":
      return <Business {...shared} />;
    case "producersSection":
      return (
        <Producers
          {...shared}
          producers={pickInOrder(data.producers, section.itemIds)}
        />
      );
    case "aboutSection":
      return <About {...shared} />;
    case "blogSection":
      return <Blog {...shared} posts={data.posts} />;
    case "visitSection":
      return (
        <Visit
          {...shared}
          settings={data.settings}
        />
      );
  }
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const t = getTranslation(lang);
  const data = await getHome(lang);

  return (
    <>
      <JsonLd data={cafeSchema(lang)} />
      <SiteHeader frameClassName="bg-dt-cream" isFullScreen>
        {data.season ? (
          <SeasonalHero season={data.season} language={lang} t={t} />
        ) : (
          <DefaultHero
            hero={data.hero}
            mapsUrl={data.settings.mapsUrl}
            language={lang}
            t={t}
          />
        )}
        <ScrollCue label={t.home.scrollDown} />
      </SiteHeader>
      <div id="content" />
      {data.season && <SeasonFacts coffee={data.season.coffee} t={t} />}
      {data.sections.map((section) => (
        <Section
          key={section._type}
          section={section}
          data={data}
          language={lang}
        />
      ))}
      {data.sections.at(-1)?._type !== "visitSection" && (
        <div className="pb-section" />
      )}
    </>
  );
}

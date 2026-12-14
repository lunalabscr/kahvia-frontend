import type { Metadata } from "next";
import CafeteriaMenu from "@/components/CafeteriaMenu";
import { translations, type Language } from "@/i18n/translations";

type Props = {
  params: Promise<{ lang: string }>;
};

function getLanguage(lang: string): Language {
  return lang === "es" ? "es" : "en";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const language = getLanguage((await params).lang);
  const text = translations[language].cafeteriaMenu;

  return {
    title: `${text.title} | Dos Tazas`,
    description: text.metaDescription,
    alternates: {
      canonical: `/${language}/menu`,
      languages: { es: "/es/menu", en: "/en/menu" },
    },
  };
}

export default async function MenuPage({ params }: Props) {
  const language = getLanguage((await params).lang);
  const text = translations[language].cafeteriaMenu;

  return (
    <div className="min-h-screen bg-dt-cream pt-32 pb-24 font-gotham">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-4 text-center font-titan text-4xl text-dt-red md:text-5xl">
          {text.title}
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-center text-dt-wine">
          {text.subtitle}
        </p>
        <CafeteriaMenu language={language} text={text} />
      </div>
    </div>
  );
}

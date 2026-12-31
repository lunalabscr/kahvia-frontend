import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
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
    <>
      <PageHeader title={text.title} subtitle={text.subtitle} />
      <div className="mx-auto max-w-5xl px-4 pt-6 pb-24 sm:px-6 lg:px-8">
        <CafeteriaMenu language={language} text={text} />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import KitView from "@/components/store/KitView";
import { getTranslation } from "@/i18n/translations";
import { formatPrice } from "@/lib/format";
import { urlFor } from "@/sanity/image";
import { getKit, getRelatedItems } from "@/sanity/market";
import { getSettings } from "@/sanity/settings";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

const languageOf = (lang: string) => (lang === "en" ? "en" : "es");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const kit = await getKit(slug, lang);
  const t = getTranslation(lang);
  if (!kit) return { title: t.notFound.title };

  const title = `${kit.name} | Dos Tazas`;
  const description = t.kit.metaDescription
    .replace("{name}", kit.name)
    .replace("{price}", formatPrice(kit.price, languageOf(lang)));
  const url = `/${lang}/kit/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      type: "website",
      url,
      locale: lang,
      siteName: "Café Dos Tazas",
      images: kit.image
        ? [urlFor(kit.image).width(1200).height(630).url()]
        : ["/logo-seo.svg"],
    },
  };
}

export default async function KitPage({ params }: Props) {
  const { lang, slug } = await params;
  const kit = await getKit(slug, lang);
  if (!kit) notFound();

  const [settings, relatedItems] = await Promise.all([
    getSettings(languageOf(lang)),
    getRelatedItems(lang, kit._id, "kit"),
  ]);

  return <KitView kit={kit} settings={settings} relatedItems={relatedItems} />;
}

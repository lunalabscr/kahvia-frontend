import { client } from "@/sanity/client";
import { translations } from "@/i18n/translations";

import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import BlogList from "@/components/sanity/BlogList";

type Props = {
  params: Promise<{ lang: string }>;
};

async function getInitialPosts(lang: string) {
  const POSTS_QUERY = `*[
    _type == "post"
    && defined(slug.current)
    && language == $lang
  ]|order(publishedAt desc)[0...9]{_id, title, slug, publishedAt, image, body, excerpt}`;
  return client.fetch(POSTS_QUERY, { lang });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang as "en" | "es"] || translations.en;

  return {
    title: `${t.nav.blog} | Dos Tazas`,
    description: t.home.seo.description,
  };
}

export default async function BlogPage({ params }: Props) {
  const { lang } = await params;
  const initialPosts = await getInitialPosts(lang);
  const t = translations[lang as "en" | "es"] || translations.en;

  return (
    <>
      <PageHeader title={t.nav.blog} subtitle={t.home.blog.subtitle} />
      <div className="px-page pb-section pt-6">
        <BlogList initialPosts={initialPosts} lang={lang} />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { PortableTextBlock } from "@portabletext/react";
import SiteHeader from "@/components/SiteHeader";
import RelatedItems from "@/components/store/RelatedItems";
import RichText from "@/components/ui/RichText";
import { getTranslation, translations } from "@/i18n/translations";
import type { PostSummary } from "@/interfaces/home";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { getMarketItems } from "@/sanity/market";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

interface Post extends PostSummary {
  publishedAt: string;
  excerpt?: string;
  keywords?: string[] | string;
  body?: PortableTextBlock[];
}

async function getPost(slug: string, lang: string): Promise<Post | null> {
  const query = `*[_type == "post" && slug.current == $slug && language == $lang][0]`;
  return client.fetch<Post | null>(query, { slug, lang });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;

  const post = await getPost(slug, lang);

  if (!post) {
    return {
      title: getTranslation(lang).notFound.title,
    };
  }

  const t = translations[lang as "en" | "es"] || translations.en;
  const regularKeywords = t.home.seo.keywords;
  const postKeywords = Array.isArray(post.keywords)
    ? post.keywords.join(", ")
    : post.keywords || "";

  const combinedKeywords = [postKeywords, regularKeywords]
    .filter(Boolean)
    .join(", ");

  return {
    title: `${post.title} | Dos Tazas`,
    description: post.excerpt,
    keywords: combinedKeywords,
    alternates: {
      canonical: `/${lang}/post/${slug}`,
      languages: {
        en: `/en/post/${slug}`,
        es: `/es/post/${slug}`,
      },
    },
    openGraph: {
      title: `${post.title} | Dos Tazas`,
      description: post.excerpt,
      type: "article",
      url: `/${lang}/post/${slug}`,
      locale: lang,
      siteName: "Café Dos Tazas",
      images: post.image
        ? [
            {
              url: urlFor(post.image).width(1200).height(630).url(),
              width: 1200,
              height: 630,
              alt: post.title,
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

export default async function PostPage({ params }: Props) {
  const { lang, slug } = await params;
  const [post, items] = await Promise.all([
    getPost(slug, lang),
    getMarketItems(lang),
  ]);
  if (!post) notFound();

  return (
    <>
      <SiteHeader />
      <article className="mx-auto max-w-[760px] px-5 pt-[clamp(28px,2.6vw,40px)]">
        <h1 className="text-[clamp(30px,3vw,42px)] leading-[1.12] font-bold text-balance">
          {post.title}
        </h1>
        <p className="mt-4 text-[17px] text-dt-wine">
          {new Date(post.publishedAt).toLocaleDateString(lang, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        {post.image && (
          <div className="relative my-8 aspect-[1.6] overflow-hidden rounded-[32px] bg-dt-stone">
            <Image
              src={urlFor(post.image).width(1600).height(1000).url()}
              alt=""
              fill
              priority
              sizes="(min-width: 860px) 720px, 100vw"
              className="object-cover"
            />
          </div>
        )}
        {post.body && <RichText value={post.body} />}
      </article>
      <RelatedItems items={items.slice(0, 3)} />
    </>
  );
}

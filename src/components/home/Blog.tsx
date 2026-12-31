import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Language, Translation } from "@/i18n/translations";
import type { HomeSection, PostSummary } from "@/interfaces/home";
import { urlFor } from "@/sanity/image";

interface BlogProps {
  section: HomeSection;
  posts: PostSummary[];
  language: Language;
  t: Translation;
}

const ZOOM =
  "object-cover transition-transform duration-600 motion-safe:group-hover:scale-[1.035]";

export default function Blog({ section, posts, language, t }: BlogProps) {
  const [newest, ...others] = posts;
  if (!newest) return null;

  return (
    <section id="blog" className="px-page pt-section pb-section">
      <SectionHeading
        title={section.title || t.home.blog.title}
        subtitle={section.subtitle || t.home.blog.subtitle}
        link={{ href: `/${language}/blog`, label: t.home.blog.seeAll }}
      />
      <div className="mt-[clamp(26px,2.2vw,34px)] grid gap-x-[clamp(24px,4vw,64px)] gap-y-9 desk:grid-cols-[1.35fr_1fr]">
        <Link
          href={`/${language}/post/${newest.slug.current}`}
          className="group block min-w-0"
        >
          <span className="relative block aspect-[1.36] desk:aspect-[1.75] overflow-hidden rounded-[32px] bg-dt-stone">
            {newest.image && (
              <Image
                src={urlFor(newest.image).width(1400).url()}
                alt=""
                fill
                sizes="(min-width: 860px) 55vw, 100vw"
                className={ZOOM}
              />
            )}
          </span>
          <h3 className="mt-5 text-[clamp(22px,1.8vw,26px)] leading-[1.28] font-bold text-balance">
            {newest.title}
          </h3>
        </Link>
        <div className="min-w-0">
          {others.map((post) => (
            <Link
              key={post._id}
              href={`/${language}/post/${post.slug.current}`}
              className="group flex items-center gap-[clamp(18px,2.4vw,36px)] border-t-2 border-dt-espresso py-6 desk:py-5"
            >
              <h3 className="min-w-0 flex-1 text-[clamp(19px,1.5vw,21px)] leading-[1.3] font-bold">
                {post.title}
              </h3>
              <span className="relative block aspect-[1.25] flex-[0_0_46%] desk:flex-[0_0_38%] overflow-hidden rounded-[20px] bg-dt-stone">
                {post.image && (
                  <Image
                    src={urlFor(post.image).width(700).url()}
                    alt=""
                    fill
                    sizes="(min-width: 860px) 20vw, 42vw"
                    className={ZOOM}
                  />
                )}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

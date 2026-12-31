import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import team from "@/assets/images/home/team.webp";
import { pill } from "@/components/ui/pill";
import type { Language, Translation } from "@/i18n/translations";
import type { HomeSection } from "@/interfaces/home";
import { urlFor } from "@/sanity/image";

/** "¿Quiénes somos?", until another post is picked in the Studio. */
const DEFAULT_STORY: Record<Language, string> = {
  es: "dos-tazas-cafe-con-espiritu-libre",
  en: "dos-tazas-free-spirit-coffee",
};

interface AboutProps {
  section: HomeSection;
  language: Language;
  t: Translation;
}

export default function About({ section, language, t }: AboutProps) {
  const { image } = section;
  const story = section.storySlug ?? DEFAULT_STORY[language];

  return (
    <section
      id="about"
      className="px-page pt-section pb-section flex flex-wrap items-center gap-x-[clamp(28px,4vw,60px)] gap-y-9 bg-dt-cream"
    >
      <div className="relative aspect-[1.3] desk:aspect-[1.65] min-w-0 flex-[1.15_1_400px] overflow-hidden rounded-[32px] max-desk:flex-[1_1_100%]">
        <Image
          src={image ? urlFor(image).width(1500).url() : team}
          alt={image?.alt || t.home.about.imageAlt}
          fill
          sizes="(min-width: 860px) 50vw, 100vw"
          className="object-cover object-[88%_50%]"
        />
      </div>
      <div className="min-w-0 flex-[1_1_340px] max-desk:flex-[1_1_100%]">
        <figure>
          <div
            aria-hidden
            className="h-14 font-titan text-[94px] desk:h-11 desk:text-[72px] leading-[0.8] text-dt-red"
          >
            “
          </div>
          <blockquote className="font-titan text-[clamp(27px,2.2vw,34px)] leading-[1.12] text-balance text-dt-red">
            {section.quote || t.home.about.quote}
          </blockquote>
          <figcaption className="mt-4 text-[17px] font-bold">
            Dos Tazas
          </figcaption>
        </figure>
        <p className="mt-6 max-w-[28em] desk:mt-5 desk:pt-5 border-t-2 border-dt-espresso pt-6 text-[18px] leading-[1.55]">
          {section.text || t.home.about.text}
        </p>
        <Link
          href={`/${language}/post/${story}`}
          className={`${pill("red")} mt-[26px]`}
        >
          {t.home.about.cta}
          <ArrowRight size={19} aria-hidden />
        </Link>
      </div>
    </section>
  );
}

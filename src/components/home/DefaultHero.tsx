import Image from "next/image";
import Link from "next/link";
import { MapPin, ShoppingBag } from "lucide-react";
import barista from "@/assets/images/home/barista.webp";
import { pill } from "@/components/ui/pill";
import type { Language, Translation } from "@/i18n/translations";
import type { HomeHero } from "@/interfaces/home";
import { heroLines, heroScale } from "@/lib/hero-title";
import { urlFor } from "@/sanity/image";

interface DefaultHeroProps {
  hero: HomeHero;
  mapsUrl: string;
  language: Language;
  t: Translation;
}

/** Opens the page when there is no seasonal coffee. */
export default function DefaultHero({
  hero,
  mapsUrl,
  language,
  t,
}: DefaultHeroProps) {
  const lines = heroLines(hero.title || t.home.hero.title);

  return (
    <>
      <div className="relative flex grow flex-col desk:min-h-[400px] desk:flex-row desk:items-center">
        <h1
          className="px-page relative z-10 font-brush text-[calc(min(22vw,10.5svh)*var(--fit))] leading-[0.94] desk:text-[calc(clamp(72px,8.4vw,132px)*var(--fit))]"
          style={{ "--fit": heroScale(lines) } as React.CSSProperties}
        >
          {lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <div className="rise relative -mt-[7svh] min-h-[27svh] w-full grow desk:aspect-[849/900] desk:grow-0 desk:absolute desk:right-0 desk:bottom-0 desk:mt-0 desk:h-full desk:w-auto">
          <Image
            src={hero.image ? urlFor(hero.image).width(1200).url() : barista}
            alt={hero.image?.alt || t.home.hero.imageAlt}
            fill
            priority
            sizes="(min-width: 860px) 45vw, 92vw"
            className="object-contain object-right-bottom"
          />
        </div>
      </div>
      <div className="px-page flex flex-col gap-x-8 gap-y-[18px] bg-dt-blush pt-6 pb-[68px] text-dt-espresso desk:flex-row desk:items-center desk:justify-between desk:pt-6 desk:pb-[72px]">
        <p className="max-w-[30em] text-[clamp(18px,1.4vw,20px)] leading-normal">
          {hero.text || t.home.hero.text}
        </p>
        <div className="flex shrink-0 flex-wrap gap-2 desk:gap-3">
          <Link
            href={`/${language}/market`}
            className={`${pill("red")} max-desk:gap-2 max-desk:px-4 max-desk:text-[15px]`}
          >
            {t.home.hero.buy}
            <ShoppingBag size={19} aria-hidden />
          </Link>
          <a
            href={mapsUrl}
            className={`${pill("espresso")} max-desk:gap-2 max-desk:px-4 max-desk:text-[15px]`}
          >
            {t.home.hero.directions}
            <MapPin size={19} aria-hidden />
          </a>
        </div>
      </div>
    </>
  );
}

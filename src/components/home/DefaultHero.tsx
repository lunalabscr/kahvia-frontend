import Image from "next/image";
import Link from "next/link";
import { MapPin, ShoppingBag } from "lucide-react";
import barista from "@/assets/images/home/barista-bar.webp";
import HeroDecorations from "@/components/home/HeroDecorations";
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
  const image = hero.image ? urlFor(hero.image).width(1400).url() : barista;
  // PNGs come without a background, so they sit on the red instead of filling the space.
  const isCutout = typeof image === "string" && image.includes(".png");

  return (
    <>
      <HeroDecorations />
      <div className="relative flex grow flex-col desk:grid desk:min-h-[400px] desk:grid-cols-2 desk:grid-rows-[1fr_auto_auto_1fr]">
        <h1
          className="px-5 font-brush text-[calc(min(20vw,10.5svh)*var(--fit))] leading-[0.94] desk:row-start-2 desk:pr-0 desk:pl-[max(clamp(20px,4vw,64px),(100vw-1160px)/2)] desk:text-[calc(clamp(68px,7.8vw,124px)*var(--fit))]"
          style={{ "--fit": heroScale(lines) } as React.CSSProperties}
        >
          {lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <div
          className={`relative mt-4 min-h-[22svh] w-full grow overflow-hidden desk:col-start-2 desk:row-span-4 desk:row-start-1 desk:mt-0 ${isCutout ? "" : "desk:rounded-tl-[clamp(80px,12vw,220px)]"}`}
        >
          <Image
            src={image}
            alt={hero.image?.alt || t.home.hero.imageAlt}
            fill
            priority
            sizes="(min-width: 860px) 50vw, 100vw"
            className={
              isCutout
                ? "object-contain p-6 desk:p-14"
                : "object-cover object-[50%_35%]"
            }
          />
        </div>
        <div className="bg-dt-blush px-5 pt-5 pb-[68px] text-dt-espresso desk:row-start-3 desk:bg-transparent desk:pt-[clamp(20px,1.8vw,30px)] desk:pr-8 desk:pb-9 desk:pl-[max(clamp(20px,4vw,64px),(100vw-1160px)/2)] desk:text-dt-cream">
          <p className="max-w-[24em] text-[17px] leading-snug desk:text-[clamp(18px,1.4vw,19px)] desk:leading-normal">
            {hero.text || t.home.hero.text}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 desk:mt-6 desk:gap-3">
            <Link
              href={`/${language}/market`}
              className={`${pill("red")} max-desk:gap-2 max-desk:px-4 max-desk:text-[15px] desk:bg-dt-cream desk:text-dt-espresso`}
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
      </div>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { MapPin, ShoppingBag } from "lucide-react";
import barista from "@/assets/images/home/barista-bar.webp";
import twoCups from "@/assets/images/home/two-cups.svg";
import BackgroundVideo from "@/components/home/BackgroundVideo";
import HeroDecorations from "@/components/home/HeroDecorations";
import { pill } from "@/components/ui/pill";
import type { Language, Translation } from "@/i18n/translations";
import type { HomeHero } from "@/interfaces/home";
import { heroLines, heroScale } from "@/lib/hero-title";
import { drawingUrl } from "@/sanity/drawing";
import { urlFor } from "@/sanity/image";

interface DefaultHeroProps {
  hero: HomeHero;
  mapsUrl: string;
  language: Language;
  t: Translation;
}

/** Opens the page when there is no seasonal coffee. */
export default async function DefaultHero({
  hero,
  mapsUrl,
  language,
  t,
}: DefaultHeroProps) {
  const lines = heroLines(hero.title || t.home.hero.title);
  // Covers saved before there were variants only have a drawing.
  const variant = hero.variant ?? (hero.image ? "drawing" : "photo");
  const isDrawing = variant === "drawing";
  const picture = isDrawing ? hero.image : hero.photo;
  const pictureUrl =
    picture &&
    (isDrawing ? await drawingUrl(picture) : urlFor(picture).width(1400).url());

  const text = hero.text || t.home.hero.text;
  const title = (
    <h1
      className="font-brush text-[calc(min(20vw,10.5svh)*var(--fit))] leading-[0.94] desk:text-[calc(clamp(68px,7.8vw,124px)*var(--fit))]"
      style={{ "--fit": heroScale(lines) } as React.CSSProperties}
    >
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </h1>
  );
  const buttons = (
    <div className="mt-4 flex flex-wrap gap-2 desk:mt-6 desk:gap-3">
      <Link
        href={`/${language}/market`}
        className={`${pill(isDrawing ? "cream" : "red")} max-desk:gap-2 max-desk:px-4 max-desk:text-[15px] desk:bg-dt-cream desk:text-dt-espresso`}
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
  );

  if (variant === "video" && hero.video) {
    return (
      <>
        <BackgroundVideo
          src={hero.video}
          poster={pictureUrl ?? undefined}
          className="absolute inset-0 size-full object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-dt-espresso/90 via-dt-espresso/45 to-transparent desk:bg-linear-to-r desk:from-dt-espresso/85"
        />
        <div className="relative mt-auto px-5 pt-6 pb-[76px] desk:my-auto desk:pt-6 desk:pr-8 desk:pl-[max(clamp(20px,4vw,64px),(100vw-1160px)/2)]">
          {title}
          <p className="mt-4 max-w-[24em] text-[17px] leading-snug desk:mt-6 desk:text-[clamp(18px,1.4vw,19px)] desk:leading-normal">
            {text}
          </p>
          {buttons}
        </div>
      </>
    );
  }

  return (
    <>
      <HeroDecorations />
      <div className="relative flex grow flex-col desk:grid desk:min-h-[400px] desk:grid-cols-2 desk:grid-rows-[1fr_auto_auto_1fr]">
        <div className="px-5 desk:row-start-2 desk:pr-0 desk:pl-[max(clamp(20px,4vw,64px),(100vw-1160px)/2)]">
          {title}
        </div>
        <div
          className={`relative min-h-[22svh] short-phone:min-h-[16svh] w-full grow overflow-hidden desk:col-start-2 desk:row-span-4 desk:row-start-1 desk:mt-0 ${isDrawing ? "mt-1" : "mt-4 desk:rounded-tl-[clamp(80px,12vw,220px)]"}`}
        >
          <Image
            src={pictureUrl ?? (isDrawing ? twoCups : barista)}
            alt={picture?.alt || (isDrawing ? "" : t.home.hero.imageAlt)}
            fill
            priority
            sizes="(min-width: 860px) 50vw, 100vw"
            className={
              isDrawing
                ? "object-contain px-5 py-1 desk:p-14"
                : "object-cover object-[50%_35%]"
            }
          />
        </div>
        <div
          className={`${isDrawing ? "pt-2" : "bg-dt-blush pt-5 text-dt-espresso"} px-5 pb-[68px] desk:row-start-3 desk:bg-transparent desk:pt-[clamp(20px,1.8vw,30px)] desk:pr-8 desk:pb-9 desk:pl-[max(clamp(20px,4vw,64px),(100vw-1160px)/2)] desk:text-dt-cream`}
        >
          <p className="max-w-[24em] text-[17px] leading-snug desk:text-[clamp(18px,1.4vw,19px)] desk:leading-normal">
            {text}
          </p>
          {buttons}
        </div>
      </div>
    </>
  );
}

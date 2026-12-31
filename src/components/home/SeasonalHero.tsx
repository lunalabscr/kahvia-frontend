import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import twoCups from "@/assets/images/home/two-cups.svg";
import HeroDecorations from "@/components/home/HeroDecorations";
import TastingNotes from "@/components/ui/TastingNotes";
import { pill } from "@/components/ui/pill";
import type { Language, Translation } from "@/i18n/translations";
import type { Season } from "@/interfaces/home";
import { formatWeight } from "@/lib/coffee";
import { formatPrice } from "@/lib/format";
import { heroLines, heroScale } from "@/lib/hero-title";
import { whatsappUrl } from "@/lib/whatsapp";
import { urlFor } from "@/sanity/image";

interface SeasonalHeroProps {
  season: Season;
  language: Language;
  t: Translation;
}

/** The line next to the button: the price, the date, or that it ran out. */
function seasonNote({ season, language, t }: SeasonalHeroProps): string {
  if (season.status === "soldOut") return t.season.soldOut.note;
  if (season.status === "soon") {
    if (!season.availableFrom) return "";
    const date = new Intl.DateTimeFormat(language, {
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    }).format(new Date(season.availableFrom));
    return t.season.soon.date.replace("{date}", date);
  }
  const [presentation] = season.coffee.presentations ?? [];
  return presentation
    ? `${formatPrice(presentation.price, language)} · ${formatWeight(presentation.weight)}`
    : "";
}

function seasonHref({ season, language, t }: SeasonalHeroProps): string {
  const { coffee, status } = season;
  if (status === "soon") {
    return whatsappUrl(t.season.soon.message.replace("{name}", coffee.name));
  }
  return status === "available"
    ? `/${language}/product/${coffee.slug.current}`
    : `/${language}/market`;
}

export default function SeasonalHero(props: SeasonalHeroProps) {
  const { season, t } = props;
  const { coffee, status } = season;
  const lines = heroLines(coffee.name);
  const picture = coffee.cutoutImage ?? coffee.image;
  const note = seasonNote(props);

  return (
    <>
      <HeroDecorations />
      <div className="relative flex grow flex-col desk:grid desk:min-h-[400px] desk:grid-cols-[minmax(0,1fr)_clamp(210px,25vw,400px)] desk:grid-rows-[1fr_auto_auto_1fr] desk:gap-x-[clamp(24px,3vw,56px)] desk:px-[max(clamp(20px,4vw,64px),(100vw-1160px)/2)]">
        <div className="px-5 desk:row-start-2 desk:p-0">
          <p className="mb-2.5 text-[clamp(17px,1.4vw,19px)] font-bold">
            {season.label || t.season[status].label}
          </p>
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
        </div>
        {picture ? (
          <div
            className={`rise relative mx-auto mt-3 min-h-[150px] short-phone:min-h-[120px] w-full grow desk:col-start-2 desk:row-span-4 desk:row-start-1 desk:mt-0 desk:h-auto desk:max-h-none desk:w-full ${coffee.cutoutImage ? "" : "mb-6 desk:mb-0"}`}
          >
            <Image
              src={urlFor(picture).width(1000).url()}
              alt={coffee.name}
              fill
              priority
              sizes="(min-width: 860px) 25vw, 80vw"
              className={
                coffee.cutoutImage
                  ? "object-contain object-bottom"
                  : "object-contain desk:py-10"
              }
            />
          </div>
        ) : (
          <Image
            src={twoCups}
            alt=""
            priority
            className="rise m-auto w-[58%] py-6 desk:py-0 desk:col-start-2 desk:row-span-4 desk:row-start-1 desk:my-0 desk:w-full desk:self-center"
          />
        )}
        <div className="bg-dt-blush px-5 pt-5 pb-[68px] text-dt-espresso desk:row-start-3 desk:bg-transparent desk:px-0 desk:pb-9 desk:pt-[clamp(20px,1.8vw,30px)] desk:text-dt-cream">
          <p
            className={`max-w-[27em] ${season.text ? "" : "short-phone:hidden"} text-[17px] leading-snug desk:text-[clamp(18px,1.4vw,19px)] desk:leading-normal`}
          >
            {season.text || t.season[status].text}
          </p>
          <TastingNotes
            notes={coffee.tastingNotes}
            label={t.season.tastingNotes}
            className="mt-3 desk:mt-[18px]"
          />
          <div className="mt-4 flex flex-col-reverse short-phone:mt-3 items-start gap-x-6 gap-y-3 desk:mt-6 desk:flex-row desk:items-center">
            <Link
              href={seasonHref(props)}
              className={`${pill("red")} desk:bg-dt-cream desk:text-dt-espresso`}
            >
              {t.season[status].cta}
              <ArrowRight size={19} aria-hidden />
            </Link>
            {note && (
              <strong className="text-[clamp(21px,1.6vw,23px)]">{note}</strong>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

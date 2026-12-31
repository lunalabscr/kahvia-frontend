"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import CoffeePicture from "@/components/ui/CoffeePicture";
import KitPicture from "@/components/ui/KitPicture";
import { smallPill } from "@/components/ui/pill";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import type { Translation } from "@/i18n/translations";
import type { MarketItem } from "@/interfaces/market";
import { equipmentLine } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { urlFor } from "@/sanity/image";

const SIZES = "(min-width: 860px) 32vw, 50vw";

export function itemHref(item: MarketItem, language: string): string {
  return `/${language}/${item._type}/${item.slug.current}`;
}

/** Coffee has several sizes, so its price is the lowest one. */
export function itemPrice(
  item: MarketItem,
  t: Translation,
  language: "en" | "es",
): string {
  const price = formatPrice(item.price, language);
  return item._type === "product"
    ? t.market.from.replace("{price}", price)
    : price;
}

export function StorePicture({ item }: { item: MarketItem }) {
  if (item._type === "kit") {
    return (
      <KitPicture kit={{ ...item, items: item.items ?? [] }} sizes={SIZES} />
    );
  }
  if (item._type === "product") {
    return <CoffeePicture coffee={item} alt="" sizes={SIZES} />;
  }
  if (!item.image) return null;
  return (
    <Image
      src={urlFor(item.image).width(900).url()}
      alt=""
      fill
      sizes={SIZES}
      className="object-contain mix-blend-multiply"
    />
  );
}

/** Coffee needs a size and a grind, so its button opens the product page. */
function StoreAction({ item }: { item: MarketItem }) {
  const { t, language } = useLanguage();
  const { addItem } = useCart();
  const { image, _type: type } = item;

  if (!item.inStock) {
    return (
      <span className="inline-flex min-h-[50px] items-center font-bold text-dt-wine">
        {t.market.soldOut}
      </span>
    );
  }
  if (type === "equipment" && image) {
    return (
      <button
        type="button"
        onClick={() => addItem(equipmentLine({ ...item, image }))}
        className={smallPill("red")}
      >
        {t.cart.addToCart}
        <span className="sr-only">{item.name}</span>
        <ShoppingBag size={18} aria-hidden />
      </button>
    );
  }
  return (
    <Link href={itemHref(item, language)} className={smallPill("espresso")}>
      {t.market.choose}
      <span className="sr-only">{item.name}</span>
      <ArrowRight size={18} aria-hidden />
    </Link>
  );
}

export default function StoreCard({ item }: { item: MarketItem }) {
  const { t, language } = useLanguage();
  const background =
    item._type === "equipment"
      ? "bg-dt-stone"
      : item.isSeasonal
        ? "bg-dt-blush"
        : "bg-dt-cream";

  return (
    <article className="flex min-w-0 flex-col">
      <Link
        href={itemHref(item, language)}
        aria-label={t.market.view.replace("{name}", item.name)}
        className={`group rounded-panel relative block h-[200px] overflow-hidden p-4 desk:h-[clamp(210px,18vw,250px)] desk:p-5 ${background}`}
      >
        {item.isSeasonal && (
          <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-dt-red px-[13px] py-[7px] text-sm font-bold text-white desk:top-[18px] desk:left-[18px]">
            {t.season.tag}
          </span>
        )}
        <span className="relative block size-full transition-transform duration-600 motion-safe:group-hover:scale-[1.035]">
          <StorePicture item={item} />
        </span>
      </Link>
      <h2 className="mt-5 text-[16px] desk:mt-4 leading-[1.15] font-bold desk:text-[18.5px]">
        <Link href={itemHref(item, language)}>{item.name}</Link>
      </h2>
      <p className="mt-2 text-[15px] leading-[1.4] text-dt-wine desk:text-base">
        {item.detail || t.market.categories[item.category]}
      </p>
      {item.tastingNotes && item.tastingNotes.length > 0 && (
        <p className="mt-2 text-[15px] leading-[1.4] font-bold desk:text-base">
          {item.tastingNotes.join(", ")}
        </p>
      )}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
        <strong className="text-[17px] leading-tight desk:text-[17px]">
          {itemPrice(item, t, language)}
        </strong>
        <StoreAction item={item} />
      </div>
    </article>
  );
}

/** Kits take the whole row. */
export function KitBanner({ item }: { item: MarketItem }) {
  const { t, language } = useLanguage();

  return (
    <article className="rounded-panel col-span-full flex flex-wrap items-center overflow-hidden bg-dt-blush">
      <div className="min-w-0 flex-[1_1_280px] p-[clamp(24px,3vw,44px)]">
        <h2 className="font-titan text-[clamp(28px,2.4vw,36px)] leading-[1.04]">
          <Link href={itemHref(item, language)}>{item.name}</Link>
        </h2>
        <p className="mt-3.5 max-w-[26em] text-[17px] leading-normal">
          {item.detail}
        </p>
        <div className="mt-[22px] flex flex-wrap items-center gap-x-6 gap-y-3.5">
          <strong className="text-[22px]">
            {itemPrice(item, t, language)}
          </strong>
          <StoreAction item={item} />
        </div>
      </div>
      <div className="relative h-[230px] min-w-0 flex-[1_1_280px] desk:h-[clamp(240px,20vw,300px)]">
        <StorePicture item={item} />
      </div>
    </article>
  );
}

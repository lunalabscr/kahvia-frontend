"use client";

import Link from "next/link";
import {
  itemHref,
  itemPrice,
  StorePicture,
} from "@/components/store/StoreCard";
import { useLanguage } from "@/context/LanguageContext";
import type { MarketItem } from "@/interfaces/market";

export default function RelatedItems({ items }: { items: MarketItem[] }) {
  const { t, language } = useLanguage();
  if (items.length === 0) return null;

  return (
    <section className="px-page pt-section pb-[clamp(64px,5vw,84px)]">
      <h2 className="font-titan text-[clamp(28px,2.4vw,36px)] leading-[1.04]">
        {t.product.related}
      </h2>
      <div className="rail -mx-5 mt-9 desk:mt-6 px-5 desk:mx-0 desk:px-0">
        {items.map((item) => (
          <Link
            key={item._id}
            href={itemHref(item, language)}
            className="group block min-w-0 flex-[0_0_70%] desk:max-w-[33%] desk:flex-1"
          >
            <span
              className={`relative block h-[240px] desk:h-[clamp(200px,17vw,240px)] overflow-hidden rounded-[32px] p-[22px] ${item._type === "equipment" ? "bg-dt-stone" : "bg-dt-blush"}`}
            >
              <span className="relative block size-full transition-transform duration-600 motion-safe:group-hover:scale-[1.035]">
                <StorePicture item={item} />
              </span>
            </span>
            <strong className="mt-4 block text-[18px] leading-tight">
              {item.name}
            </strong>
            <span className="mt-1.5 block text-[18px] font-bold">
              {itemPrice(item, t, language)}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

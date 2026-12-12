"use client";

import Link from "next/link";
import Image from "next/image";
import pictoProduct from "@/assets/images/brand/decoration-color/PINTOGRAMA-20.svg";
import { ArrowRight } from "lucide-react";
import { urlFor } from "@/sanity/image";
import { useLanguage } from "@/context/LanguageContext";
import { formatPrice } from "@/lib/format";
import type { MarketItem } from "@/interfaces/market";

interface MarketCardProps {
  item: MarketItem;
}

export default function MarketCard({ item }: MarketCardProps) {
  const { language, t } = useLanguage();

  const href = `/${language}/${item._type === "equipment" ? "equipment" : "product"}/${item.slug.current}`;
  const badge = item.badge || t.market.filters[item.category];
  // Coffee shows the price of its first presentation, so label it as a floor.
  const isFromPrice = item.category === "coffee";

  return (
    <Link
      href={href}
      className={`group bg-[#f6e7d2] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full border border-transparent hover:border-neutral-100 ${
        item.inStock ? "" : "opacity-75"
      }`}
    >
      <div className="aspect-square bg-neutral-50 relative overflow-hidden">
        {item.image ? (
          <Image
            src={urlFor(item.image).width(400).height(400).url()}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Image
            src={pictoProduct}
            alt=""
            fill
            className="object-contain bg-[#791216] p-8 sm:p-12"
          />
        )}
        {!item.inStock && (
          <span className="absolute top-3 left-3 bg-[#791216] text-[#f6e7d2] text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">
            {t.market.soldOut}
          </span>
        )}
      </div>

      <div className="p-4 sm:p-6 flex flex-col grow bg-[#b82324]">
        <div className="mb-2 flex flex-wrap gap-2 items-center">
          <span className="text-xs font-bold tracking-wider text-[#f6e7d2] uppercase line-clamp-1">
            {badge}
          </span>
          <span className="text-[10px] font-bold tracking-wider bg-[#f6e7d2] text-[#b82324] px-2 py-0.5 rounded-full uppercase">
            {t.market.filters[item.category]}
          </span>
        </div>
        <h3 className="text-base sm:text-lg md:text-xl font-gotham font-black text-[#f6e7d2] mb-2 leading-tight group-hover:text-white transition-colors">
          {item.name}
        </h3>

        <div className="mt-auto pt-4 flex justify-between items-end border-t border-[#f6e7d2]/50">
          <span className="text-[#f6e7d2] font-bold text-base sm:text-lg" suppressHydrationWarning>
            {isFromPrice && `${t.market.from} `}
            {formatPrice(item.price, language)}
          </span>
          <div className="hidden sm:flex items-center gap-1 text-sm font-medium text-[#f6e7d2]">
            {t.product.details}
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

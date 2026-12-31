"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import type { MarketItem } from "@/interfaces/market";
import { equipmentLine } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { urlFor } from "@/sanity/image";

function AccessoryCard({ item }: { item: MarketItem }) {
  const { t, language } = useLanguage();
  const { addItem } = useCart();
  const { image } = item;

  return (
    <article className="flex min-w-0 flex-[0_0_76%] flex-col rounded-[28px] bg-dt-stone p-[22px] desk:rounded-none desk:bg-transparent desk:p-0">
      <Link
        href={`/${language}/equipment/${item.slug.current}`}
        tabIndex={-1}
        aria-hidden
        className="block h-[190px] rounded-[28px] desk:h-[clamp(190px,16vw,230px)] desk:bg-dt-stone desk:p-[22px]"
      >
        <span className="relative block h-full">
          {image && (
            <Image
              src={urlFor(image).width(700).url()}
              alt=""
              fill
              sizes="(min-width: 860px) 23vw, 70vw"
              className="object-contain mix-blend-multiply"
            />
          )}
        </span>
      </Link>
      <h3 className="mt-[18px] text-[clamp(18px,1.4vw,19px)] leading-[1.3] font-bold">
        <Link href={`/${language}/equipment/${item.slug.current}`}>
          {item.name}
        </Link>
      </h3>
      <p className="mt-1 leading-[1.45] text-dt-wine">
        {item.detail || t.market.categories[item.category]}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3.5 gap-y-1 pt-2.5">
        <strong className="text-[20px] whitespace-nowrap">
          {formatPrice(item.price, language)}
        </strong>
        {item.inStock && image ? (
          <button
            type="button"
            onClick={() => addItem(equipmentLine({ ...item, image }))}
            className="text-link text-[17px] text-dt-red"
          >
            {t.cart.addToCart}
            <span className="sr-only">{item.name}</span>
            <ArrowRight size={19} aria-hidden />
          </button>
        ) : (
          <span className="inline-flex min-h-11 items-center">
            {t.market.soldOut}
          </span>
        )}
      </div>
    </article>
  );
}

interface AccessoriesProps {
  items: MarketItem[];
  title?: string;
  subtitle?: string;
}

export default function Accessories({
  items,
  title,
  subtitle,
}: AccessoriesProps) {
  const { t, language } = useLanguage();
  if (items.length === 0) return null;

  return (
    <section id="accessories" className="pt-section pb-section">
      <div className="px-page">
        <SectionHeading
          title={title || t.home.accessories.title}
          subtitle={subtitle || t.home.accessories.subtitle}
          link={{
            href: `/${language}/market?tipo=accessories`,
            label: t.home.accessories.seeAll,
          }}
        />
      </div>
      <div className="rail px-page mt-[clamp(24px,2.2vw,34px)] desk:grid desk:grid-cols-4">
        {items.map((item) => (
          <AccessoryCard key={item._id} item={item} />
        ))}
      </div>
    </section>
  );
}

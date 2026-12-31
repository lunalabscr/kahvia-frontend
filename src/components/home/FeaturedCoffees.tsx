"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import CoffeePicture from "@/components/ui/CoffeePicture";
import OptionPills from "@/components/ui/OptionPills";
import SectionHeading from "@/components/ui/SectionHeading";
import TastingNotes from "@/components/ui/TastingNotes";
import { pill } from "@/components/ui/pill";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import type { Product } from "@/interfaces/product";
import { coffeeLine } from "@/lib/cart";
import { coffeeSummary, formatWeight } from "@/lib/coffee";
import { formatPrice } from "@/lib/format";

function CoffeeCard({ coffee }: { coffee: Product }) {
  const { t, language } = useLanguage();
  const { addItem } = useCart();
  const presentations = coffee.presentations ?? [];
  const [selected, setSelected] = useState(presentations[0]);
  const isOnSale = coffee.inStock !== false;

  const addToCart = () => {
    if (!selected) return;
    const selection = {
      amount: selected.weight,
      roast: "medium",
      grind: "bean",
    };
    addItem(coffeeLine(coffee, selection, selected.price));
  };

  return (
    <article className="rounded-panel flex min-w-0 flex-[0_0_86%] flex-col bg-dt-cream px-[clamp(22px,3vw,48px)] py-[clamp(36px,4vw,60px)] even:bg-dt-blush desk:flex-1">
      <h3 className="font-titan text-[clamp(30px,3vw,47px)] leading-[1.04]">
        <Link href={`/${language}/product/${coffee.slug.current}`}>
          {coffee.name}
        </Link>
      </h3>
      <p className="mt-3.5 max-w-[25em] text-[18px] leading-normal">
        {coffeeSummary(coffee, language)}
      </p>
      <TastingNotes
        notes={coffee.tastingNotes}
        label={t.season.tastingNotes}
        className="mt-4"
      />
      <Link
        href={`/${language}/product/${coffee.slug.current}`}
        tabIndex={-1}
        aria-hidden
        className="relative mt-5 mb-[22px] block h-[250px] transition-transform duration-500 desk:mt-[30px] desk:mb-[34px] desk:h-[clamp(340px,38vw,600px)] motion-safe:hover:scale-[1.02] motion-safe:hover:-rotate-2"
      >
        <CoffeePicture coffee={coffee} sizes="(min-width: 860px) 45vw, 80vw" />
      </Link>
      {selected && (
        <div className="mt-auto flex flex-wrap items-center justify-between gap-[18px]">
          <OptionPills
            label={t.home.coffees.size.replace("{name}", coffee.name)}
            hideLabel
            options={presentations.map(({ weight }) => ({
              value: weight,
              label: formatWeight(weight),
            }))}
            selected={selected.weight}
            onSelect={(weight) =>
              setSelected(presentations.find((p) => p.weight === weight))
            }
          />
          <strong className="text-[clamp(30px,2.9vw,44px)] leading-none tracking-tight">
            {formatPrice(selected.price, language)}
          </strong>
        </div>
      )}
      <div className="mt-6">
        <button
          type="button"
          onClick={addToCart}
          disabled={!isOnSale}
          className={pill("red")}
        >
          {isOnSale ? t.cart.addToCart : t.market.soldOut}
          <ShoppingBag size={19} aria-hidden />
        </button>
      </div>
    </article>
  );
}

interface FeaturedCoffeesProps {
  coffees: Product[];
  title?: string;
  subtitle?: string;
}

export default function FeaturedCoffees({
  coffees,
  title,
  subtitle,
}: FeaturedCoffeesProps) {
  const { t, language } = useLanguage();
  if (coffees.length === 0) return null;

  return (
    <section id="coffee">
      <div className="px-page pt-section pb-[clamp(26px,2.8vw,44px)]">
        <SectionHeading
          title={title || t.home.coffees.title}
          subtitle={subtitle || t.home.coffees.subtitle}
          link={{
            href: `/${language}/market?tipo=coffee`,
            label: t.home.coffees.seeAll,
          }}
        />
      </div>
      <div className="rail px-page">
        {coffees.map((coffee) => (
          <CoffeeCard key={coffee._id} coffee={coffee} />
        ))}
      </div>
    </section>
  );
}

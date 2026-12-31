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
    <article className="@container rounded-panel min-w-0 flex-[0_0_86%] bg-dt-cream px-[clamp(22px,2.4vw,40px)] py-9 even:bg-dt-blush desk:flex-1">
      {/* Photo beside the text when the card is wide, between it when narrow. */}
      <div className="flex h-full flex-col @min-[480px]:grid @min-[480px]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @min-[480px]:grid-rows-[1fr_auto] @min-[480px]:gap-x-6">
        <div>
          <h3 className="font-titan text-[clamp(28px,2.3vw,38px)] leading-[1.04]">
            <Link href={`/${language}/product/${coffee.slug.current}`}>
              {coffee.name}
            </Link>
          </h3>
          <p className="mt-2.5 max-w-[30em] text-[17px] leading-normal">
            {coffeeSummary(coffee, language)}
          </p>
          <TastingNotes
            notes={coffee.tastingNotes}
            label={t.season.tastingNotes}
            className="mt-4"
          />
        </div>
        <Link
          href={`/${language}/product/${coffee.slug.current}`}
          tabIndex={-1}
          aria-hidden
          className="relative mt-5 mb-[22px] block h-[250px] transition-transform duration-500 @min-[480px]:col-start-1 @min-[480px]:row-span-2 @min-[480px]:row-start-1 @min-[480px]:my-0 @min-[480px]:h-[clamp(300px,23vw,360px)] motion-safe:hover:scale-[1.02] motion-safe:hover:-rotate-2"
        >
          <CoffeePicture
            coffee={coffee}
            sizes="(min-width: 860px) 25vw, 80vw"
          />
        </Link>
        {selected && (
          <div className="mt-auto @min-[480px]:mt-6">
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
            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
              <strong className="text-[clamp(28px,2.1vw,34px)] leading-none tracking-tight">
                {formatPrice(selected.price, language)}
              </strong>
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
          </div>
        )}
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

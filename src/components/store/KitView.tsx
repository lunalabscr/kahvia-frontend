"use client";

import { useState } from "react";
import { ROASTS } from "@/components/store/CoffeeView";
import ProductLayout from "@/components/store/ProductLayout";
import KitPicture from "@/components/ui/KitPicture";
import OptionPills from "@/components/ui/OptionPills";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import type { ShopSettings } from "@/interfaces/home";
import type { Kit, KitItem } from "@/interfaces/kit";
import type { MarketItem } from "@/interfaces/market";
import { kitLine } from "@/lib/cart";

interface KitViewProps {
  kit: Kit;
  settings: ShopSettings;
  relatedItems: MarketItem[];
}

const isCoffee = (item: KitItem) => item._type === "product";

export default function KitView({ kit, settings, relatedItems }: KitViewProps) {
  const { t } = useLanguage();
  const { addItem } = useCart();
  const [roast, setRoast] = useState<(typeof ROASTS)[number]>("medium");
  const hasCoffee = kit.items.some(isCoffee);

  return (
    <ProductLayout
      name={kit.name}
      byline={kit.items.map((item) => item.name).join(" + ")}
      price={kit.price}
      body={kit.description}
      inStock={kit.inStock}
      onAdd={() => addItem(kitLine(kit, hasCoffee ? roast : undefined))}
      whatsappMessage={t.equipment.interestMessage.replace("{name}", kit.name)}
      settings={settings}
      relatedItems={relatedItems}
      showRoast={hasCoffee}
      gallery={
        <div className="rounded-panel relative h-[clamp(380px,47vw,720px)] overflow-hidden bg-dt-blush p-[clamp(0px,2vw,36px)]">
          <KitPicture kit={kit} sizes="(min-width: 860px) 50vw, 100vw" />
        </div>
      }
      options={
        hasCoffee && (
          <OptionPills
            label={t.kit.coffeeRoast}
            options={ROASTS.map((value) => ({
              value,
              label: t.product.values.roast[value],
            }))}
            selected={roast}
            onSelect={setRoast}
          />
        )
      }
      specs={kit.items.map((item) => ({
        label: isCoffee(item)
          ? t.market.categories.coffee
          : t.market.filters.accessories,
        value:
          isCoffee(item) && kit.coffeeDetail
            ? `${item.name}, ${kit.coffeeDetail}`
            : item.name,
      }))}
    />
  );
}

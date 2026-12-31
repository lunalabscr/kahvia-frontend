"use client";

import { useEffect, useState } from "react";
import ProductGallery, {
  type GalleryPhoto,
} from "@/components/store/ProductGallery";
import ProductLayout from "@/components/store/ProductLayout";
import OptionPills from "@/components/ui/OptionPills";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import type { ShopSettings } from "@/interfaces/home";
import type { MarketItem } from "@/interfaces/market";
import type { Product } from "@/interfaces/product";
import { coffeeLine, formatOptions } from "@/lib/cart";
import { formatWeight, SIZE_PARAM } from "@/lib/coffee";

export const ROASTS = ["medium", "mediumDark"] as const;
const GRINDS = ["bean", "dripper", "frenchPress", "espresso"] as const;

interface CoffeeViewProps {
  coffee: Product;
  settings: ShopSettings;
  relatedItems: MarketItem[];
}

function coffeePhotos({ cutoutImage, image, images }: Product): GalleryPhoto[] {
  const photos: GalleryPhoto[] = [];
  if (cutoutImage) photos.push({ image: cutoutImage, fit: "whole" });
  for (const photo of [image, ...(images ?? [])]) {
    if (photo) photos.push({ image: photo, fit: "cover" });
  }
  return photos;
}

export default function CoffeeView({
  coffee,
  settings,
  relatedItems,
}: CoffeeViewProps) {
  const { t, language } = useLanguage();
  const { addItem } = useCart();
  const presentations = coffee.presentations ?? [];
  const [amount, setAmount] = useState(presentations[0]?.weight ?? "");
  const [roast, setRoast] = useState<(typeof ROASTS)[number]>("medium");
  const [grind, setGrind] = useState<(typeof GRINDS)[number]>("bean");

  // Read after mount so the page itself stays static.
  useEffect(() => {
    const size = new URLSearchParams(window.location.search).get(SIZE_PARAM);
    if (size && coffee.presentations?.some(({ weight }) => weight === size)) {
      setAmount(size);
    }
  }, [coffee.presentations]);

  const price =
    presentations.find(({ weight }) => weight === amount)?.price ??
    coffee.price ??
    0;
  const line = coffeeLine(coffee, { amount, roast, grind }, price);

  return (
    <ProductLayout
      name={coffee.name}
      byline={
        coffee.producer && t.product.by.replace("{producer}", coffee.producer)
      }
      tastingNotes={coffee.tastingNotes}
      price={price}
      body={coffee.body}
      inStock={coffee.inStock !== false && price > 0}
      onAdd={() => addItem(line)}
      whatsappMessage={t.product.interestMessage
        .replace("{name}", coffee.name)
        .replace("{options}", formatOptions(t, line.options ?? []))}
      settings={settings}
      relatedItems={relatedItems}
      gallery={
        <ProductGallery
          photos={coffeePhotos(coffee)}
          alt={coffee.name}
          background="cream"
        />
      }
      options={
        <>
          {presentations.length > 0 && (
            <OptionPills
              label={t.product.options.amount}
              options={presentations.map(({ weight }) => ({
                value: weight,
                label: formatWeight(weight),
              }))}
              selected={amount}
              onSelect={setAmount}
            />
          )}
          <OptionPills
            label={t.product.options.roast}
            options={ROASTS.map((value) => ({
              value,
              label: t.product.values.roast[value],
            }))}
            selected={roast}
            onSelect={setRoast}
          />
          <OptionPills
            label={t.product.options.grind}
            options={GRINDS.map((value) => ({
              value,
              label: t.product.values.grind[value],
            }))}
            selected={grind}
            onSelect={setGrind}
          />
        </>
      }
      specs={[
        { label: t.product.variety, value: coffee.variety },
        { label: t.product.process, value: coffee.process },
        { label: t.product.roastLevel, value: coffee.roastLevel },
        { label: t.product.producer, value: coffee.producer },
        { label: t.product.origin, value: coffee.origin },
        {
          label: t.product.altitude,
          value:
            coffee.altitude && `${coffee.altitude} ${t.product.altitudeUnit}`,
        },
      ]}
    />
  );
}

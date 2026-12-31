"use client";

import ProductGallery from "@/components/store/ProductGallery";
import ProductLayout from "@/components/store/ProductLayout";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import type { Equipment } from "@/interfaces/equipment";
import type { ShopSettings } from "@/interfaces/home";
import type { MarketItem } from "@/interfaces/market";
import { equipmentLine } from "@/lib/cart";

interface EquipmentViewProps {
  equipment: Equipment;
  settings: ShopSettings;
  relatedItems: MarketItem[];
}

export default function EquipmentView({
  equipment,
  settings,
  relatedItems,
}: EquipmentViewProps) {
  const { t } = useLanguage();
  const { addItem } = useCart();
  const category = t.market.categories[equipment.category];

  return (
    <ProductLayout
      name={equipment.name}
      byline={
        equipment.summary ??
        (equipment.brand
          ? t.equipment.by
              .replace("{category}", category)
              .replace("{brand}", equipment.brand)
          : category)
      }
      price={equipment.price}
      body={equipment.body}
      inStock={equipment.inStock !== false}
      onAdd={() => addItem(equipmentLine(equipment))}
      whatsappMessage={t.equipment.interestMessage.replace(
        "{name}",
        equipment.name,
      )}
      specs={equipment.specs ?? []}
      settings={settings}
      relatedItems={relatedItems}
      showRoast={false}
      gallery={
        <ProductGallery
          photos={[
            { image: equipment.image, fit: "whole" },
            ...(equipment.images ?? []).map((image) => ({
              image,
              fit: "cover" as const,
            })),
          ]}
          alt={equipment.name}
          background="stone"
        />
      }
    />
  );
}

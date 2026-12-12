"use client";

import { WHATSAPP_NUMBER } from "@/lib/contact";
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import ContactButton from "@/components/ContactButton";
import ProductGallery from "@/components/ProductGallery";
import MarketGrid from "@/components/sanity/MarketGrid";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { equipmentLine } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import type { Equipment } from "@/interfaces/equipment";
import type { MarketItem } from "@/interfaces/market";
import pictoProduct from "@/assets/images/brand/decoration-color/PINTOGRAMA-20.svg";

interface EquipmentViewProps {
  equipment: Equipment;
  relatedItems: MarketItem[];
}

export default function EquipmentView({
  equipment,
  relatedItems,
}: EquipmentViewProps) {
  const { t, language } = useLanguage();
  const { addItem } = useCart();

  const allImages = [equipment.image, ...(equipment.images || [])].filter(Boolean);
  const inStock = equipment.inStock !== false;
  const formattedPrice = formatPrice(equipment.price, language);

  return (
    <div className="bg-[#f6e7d2] min-h-screen pt-32 pb-20 font-gotham relative overflow-hidden">
      {/* Decorative element */}
      <motion.div
        initial={{ opacity: 0, rotate: 15 }}
        animate={{ opacity: 0.15, rotate: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute -bottom-10 right-0 md:right-10 z-0 w-64 h-64 md:w-96 md:h-96 pointer-events-none"
      >
        <Image src={pictoProduct} alt="Decoration" fill className="object-contain" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Link
          href={`/${language}/market`}
          className="inline-flex items-center gap-2 mb-6 font-bold text-[#b82324] hover:text-[#791216] transition-colors"
        >
          <ArrowLeft size={18} />
          {t.cart.returnShop}
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left: Image Carousel */}
          <ProductGallery images={allImages} alt={equipment.name} />

          {/* Right: Equipment Info */}
          <div>
            <div className="mb-2 flex flex-wrap gap-2 items-center">
              <span className="text-xs font-bold tracking-wider bg-[#b82324] text-[#f6e7d2] px-3 py-1 rounded-full uppercase">
                {t.market.filters[equipment.category]}
              </span>
              {!inStock && (
                <span className="text-xs font-bold tracking-wider bg-[#791216] text-[#f6e7d2] px-3 py-1 rounded-full uppercase">
                  {t.market.soldOut}
                </span>
              )}
            </div>

            <h1 className="text-4xl font-titan font-bold text-[#b82324] mb-2">
              {equipment.name}
            </h1>
            {equipment.brand && (
              <p className="text-[#791216]/80 font-semibold mb-2">
                {t.equipment.brand}: {equipment.brand}
              </p>
            )}
            <p
              className="text-2xl font-bold text-[#791216] mb-6"
              suppressHydrationWarning
            >
              {formattedPrice}
            </p>

            <div className="prose prose-neutral max-w-none mb-8 font-gotham text-[#791216] prose-p:text-[#791216] prose-headings:text-[#b82324] prose-li:text-[#791216] prose-li:marker:text-[#b82324] prose-ul:text-[#791216] prose-ol:text-[#791216] prose-blockquote:text-[#791216] prose-blockquote:border-[#b82324] prose-strong:text-[#791216]">
              {equipment.body && <PortableText value={equipment.body} />}
            </div>

            {/* Specifications */}
            {equipment.specs && equipment.specs.length > 0 && (
              <div className="border-t border-[#b82324]/20 pt-6 mb-8">
                <span className="block text-[#b82324] font-bold mb-4">
                  {t.equipment.specs}
                </span>
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 text-sm">
                  {equipment.specs.map((spec, index) => (
                    <div key={spec._key ?? index}>
                      <span className="block text-[#b82324] font-medium mb-1">
                        {spec.label}
                      </span>
                      <span className="font-semibold text-[#791216]">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-4">
              <button
                onClick={() => addItem(equipmentLine(equipment))}
                disabled={!inStock}
                className="w-full justify-center py-3 px-6 rounded-full font-bold text-[#f6e7d2] bg-[#b82324] hover:bg-[#791216] transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#b82324]"
              >
                {inStock ? t.cart.addToCart : t.market.soldOut}
              </button>

              <ContactButton
                className="w-full justify-center"
                message={t.equipment.interestMessage.replace(
                  "{productName}",
                  equipment.name,
                )}
                phoneNumber={WHATSAPP_NUMBER}
              />
            </div>
          </div>
        </div>

        {/* Related equipment */}
        <MarketGrid items={relatedItems} title={t.equipment.related} />
      </div>
    </div>
  );
}

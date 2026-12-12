"use client";

import { WHATSAPP_NUMBER } from "@/lib/contact";
import { useState } from "react";
import { urlFor } from "@/sanity/image";
import { PortableText } from "@portabletext/react";
import ContactButton from "@/components/ContactButton";
import ProductGallery from "@/components/ProductGallery";
import type { Product } from "@/interfaces/product";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import pictoProduct from "@/assets/images/brand/decoration-color/PINTOGRAMA-20.svg";
import RelatedProducts from "@/components/RelatedProducts";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { coffeeLine } from "@/lib/cart";

interface ProductViewProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductView({
  product,
  relatedProducts,
}: ProductViewProps) {
  const { t, language } = useLanguage();
  const { addItem } = useCart();
  const hasPresentations =
    Array.isArray(product.presentations) && product.presentations.length > 0;
  const initialAmount = hasPresentations
    ? product.presentations?.[0]?.weight || "250g"
    : "250g";
  const [selectedAmount, setSelectedAmount] = useState<string>(initialAmount);
  const [selectedRoast, setSelectedRoast] = useState<"medium" | "mediumDark">("medium");
  const [selectedGrind, setSelectedGrind] = useState<"ground" | "bean">("bean");

  // Combine main image and additional images
  const allImages = [
    product.image,
    ...(product.images || []).map((img) => img),
  ].filter(Boolean);

  const currentPresentation = hasPresentations
    ? product.presentations?.find((p) => p.weight === selectedAmount)
    : undefined;
  const currentPrice = currentPresentation ? currentPresentation.price : (product.price || 0);

  const formattedPrice = formatPrice(currentPrice, language);

  return (
    <div className="bg-[#f6e7d2] min-h-screen pt-32 pb-20 font-gotham relative overflow-hidden">
      {/* Decorative element */}
      <motion.div
        initial={{ opacity: 0, rotate: 15 }}
        animate={{ opacity: 0.15, rotate: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute -bottom-10 right-0 md:right-10 z-0 w-64 h-64 md:w-96 md:h-96 pointer-events-none"
      >
        <Image
          src={pictoProduct}
          alt="Decoration"
          fill
          className="object-contain"
        />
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
          <ProductGallery images={allImages} alt={product.name} />

          {/* Right: Product Info */}
          <div>
            <h1 className="text-4xl font-titan font-bold text-[#b82324] mb-2">
              {product.name}
            </h1>
            <p className="text-2xl font-bold text-[#791216] mb-6" suppressHydrationWarning>
              {formattedPrice}
            </p>

            <div className="prose prose-neutral max-w-none mb-8 font-gotham text-[#791216] prose-p:text-[#791216] prose-headings:text-[#b82324] prose-li:text-[#791216] prose-li:marker:text-[#b82324] prose-ul:text-[#791216] prose-ol:text-[#791216] prose-blockquote:text-[#791216] prose-blockquote:border-[#b82324] prose-strong:text-[#791216]">
              {product.body && <PortableText value={product.body} />}
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 mb-8 text-sm">
              {product.variety && (
                <div>
                  <span className="block text-[#b82324] font-medium mb-1">
                    {(t.product as any).variety}
                  </span>
                  <span className="font-semibold text-[#791216]">
                    {product.variety}
                  </span>
                </div>
              )}
              {product.process && (
                <div>
                  <span className="block text-[#b82324] font-medium mb-1">
                    {t.product.process}
                  </span>
                  <span className="font-semibold text-[#791216]">
                    {product.process}
                  </span>
                </div>
              )}
              {product.roastLevel && (
                <div>
                  <span className="block text-[#b82324] font-medium mb-1">
                    {t.product.roastLevel}
                  </span>
                  <span className="font-semibold text-[#791216]">
                    {product.roastLevel}
                  </span>
                </div>
              )}
              {product.producer && (
                <div>
                  <span className="block text-[#b82324] font-medium mb-1">
                    {t.product.producer}
                  </span>
                  <span className="font-semibold text-[#791216]">
                    {product.producer}
                  </span>
                </div>
              )}
              {product.altitude && (
                <div>
                  <span className="block text-[#b82324] font-medium mb-1">
                    {t.product.altitude}
                  </span>
                  <span className="font-semibold text-[#791216]">
                    {product.altitude} {language === "es" ? "msnm" : "masl"}
                  </span>
                </div>
              )}
            </div>

            {/* Product Options */}
            <div className="space-y-6 mb-8 border-t border-[#b82324]/20 pt-6">
              {/* Amount */}
              <div>
                <span className="block text-[#b82324] font-medium mb-3">{t.product.options.amount}</span>
                <div className="flex flex-wrap gap-3">
                  {(hasPresentations ? product.presentations!.map(p => p.weight) : ["250g", "500g", "1kg"]).map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setSelectedAmount(amount)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors border-2 ${
                        selectedAmount === amount
                          ? "bg-[#b82324] text-[#f6e7d2] border-[#b82324]"
                          : "bg-transparent text-[#791216] border-[#791216]/20 hover:border-[#b82324]"
                      }`}
                    >
                      {(t.product.values.amount as any)[amount] || amount}
                    </button>
                  ))}
                </div>
              </div>

              {/* Roast */}
              <div>
                <span className="block text-[#b82324] font-medium mb-3">{t.product.options.roast}</span>
                <div className="flex flex-wrap gap-3">
                  {(["medium", "mediumDark"] as const).map((roast) => (
                    <button
                      key={roast}
                      onClick={() => setSelectedRoast(roast)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors border-2 ${
                        selectedRoast === roast
                          ? "bg-[#b82324] text-[#f6e7d2] border-[#b82324]"
                          : "bg-transparent text-[#791216] border-[#791216]/20 hover:border-[#b82324]"
                      }`}
                    >
                      {t.product.values.roast[roast]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grind */}
              <div>
                <span className="block text-[#b82324] font-medium mb-3">{t.product.options.grind}</span>
                <div className="flex flex-wrap gap-3">
                  {(["ground", "bean"] as const).map((grind) => (
                    <button
                      key={grind}
                      onClick={() => setSelectedGrind(grind)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors border-2 ${
                        selectedGrind === grind
                          ? "bg-[#b82324] text-[#f6e7d2] border-[#b82324]"
                          : "bg-transparent text-[#791216] border-[#791216]/20 hover:border-[#b82324]"
                      }`}
                    >
                      {t.product.values.grind[grind]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button
                onClick={() =>
                  addItem(
                    coffeeLine(
                      product,
                      {
                        amount: selectedAmount,
                        roast: selectedRoast,
                        grind: selectedGrind,
                      },
                      currentPrice,
                    ),
                  )
                }
                className="w-full justify-center py-3 px-6 rounded-full font-bold text-[#f6e7d2] bg-[#b82324] hover:bg-[#791216] transition-colors shadow-md"
              >
                {/* Price repeated here: on phones the one by the title is off screen
                    while the customer is choosing a size. */}
                <span suppressHydrationWarning>
                  {t.cart.addToCart} · {formattedPrice}
                </span>
              </button>
              
              <ContactButton
                className="w-full justify-center"
                message={`${t.product.interestMessage.replace("{productName}", product.name)} [${t.product.options.amount}: ${(t.product.values.amount as any)[selectedAmount] || selectedAmount}, ${t.product.options.roast}: ${t.product.values.roast[selectedRoast]}, ${t.product.options.grind}: ${t.product.values.grind[selectedGrind]}]`}
                phoneNumber={WHATSAPP_NUMBER}
              />
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <RelatedProducts
            products={relatedProducts}
            title={t.product.related}
          />
        )}
      </div>
    </div>
  );
}

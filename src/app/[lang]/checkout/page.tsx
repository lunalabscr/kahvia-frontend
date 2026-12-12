"use client";

import { WHATSAPP_NUMBER } from "@/lib/contact";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { urlFor } from "@/sanity/image";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useEffect } from "react";
import { formatOptions, toGa4Item } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import type { SanityImageSource } from "@sanity/image-url";

export default function CheckoutPage() {
  const { t, language } = useLanguage();
  const { cartItems, cartTotal, cartLanguage, updateQuantity, removeItem, clearCart } =
    useCart();

  // Prices were captured from documents in `cartLanguage`, so that — not the UI
  // language — is what decides the currency they are rendered in.
  const currency = cartLanguage === "es" ? "CRC" : "USD";

  // Trigger GA4 view_cart event on mount
  useEffect(() => {
    if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
      (window as any).gtag("event", "view_cart", {
        currency,
        value: cartTotal,
        items: cartItems.map(toGa4Item),
      });
    }
  }, [cartItems, cartTotal, currency]);

  const formattedTotal = formatPrice(cartTotal, cartLanguage);

  const handleCheckout = () => {
    // Generate WhatsApp Message
    const itemsText = cartItems
      .map((item) => {
        const formattedPrice = formatPrice(item.price * item.quantity, cartLanguage);
        const template = item.options.length
          ? t.cart.whatsappItemTemplate.replace(
              "{options}",
              formatOptions(t, item.options),
            )
          : t.cart.whatsappItemTemplateNoOptions;

        return template
          .replace("{quantity}", item.quantity.toString())
          .replace("{name}", item.name)
          .replace("{price}", formattedPrice);
      })
      .join("\n");

    const message = t.cart.whatsappMessageTemplate
      .replace("{items}", itemsText)
      .replace("{total}", formattedTotal);

    // Trigger GA4 begin_checkout event
    if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
      (window as any).gtag("event", "begin_checkout", {
        currency,
        value: cartTotal,
        items: cartItems.map(toGa4Item),
      });
    }

    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = WHATSAPP_NUMBER;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Keep the cart: if WhatsApp fails to open or the customer comes back to
    // change something, their order is still here.
    window.location.href = whatsappUrl;
  };

  if (cartItems.length === 0) {
    return (
      <div className="bg-[#f6e7d2] min-h-screen pt-32 pb-20 font-gotham">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-titan font-bold text-[#b82324] mb-6">
            {t.cart.title}
          </h1>
          <div className="bg-white/50 backdrop-blur rounded-2xl p-12 shadow-sm border border-[#791216]/10">
            <p className="text-xl text-[#791216] mb-8 font-medium">{t.cart.emptyCart}</p>
            <Link
              href={`/${language}/market`}
              className="inline-block py-3 px-8 rounded-full font-bold text-[#f6e7d2] bg-[#b82324] hover:bg-[#791216] transition-colors shadow-md"
            >
              {t.cart.returnShop}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f6e7d2] min-h-screen pt-32 pb-20 font-gotham">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-titan font-bold text-[#b82324] mb-8">
          {t.cart.title}
        </h1>

        <div className="bg-white/50 backdrop-blur rounded-2xl p-6 md:p-8 shadow-sm border border-[#791216]/10 mb-8">
          <div className="space-y-6">
            {cartItems.map((item) => {
              const formattedItemPrice = formatPrice(item.price, cartLanguage);
              // Equipment has no options, so label the row with its category instead.
              const variantLabel = item.options.length
                ? formatOptions(t, item.options, " • ")
                : t.market.filters[item.category];

              return (
                <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 py-4 border-b border-[#791216]/10 last:border-0">
                  <div className="w-24 h-24 shrink-0 bg-[#f6e7d2]/50 rounded-lg overflow-hidden relative">
                    {item.image ? (
                      <Image
                        src={urlFor(item.image as SanityImageSource)
                          .width(200)
                          .height(200)
                          .url()}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    ) : null}
                  </div>

                  <div className="grow text-center sm:text-left">
                    <h3 className="text-xl font-bold text-[#b82324] mb-1">{item.name}</h3>
                    <p className="text-sm text-[#791216]/80 font-medium mb-2">
                      {variantLabel}
                    </p>
                    <p className="text-[#791216] font-semibold" suppressHydrationWarning>
                      {formattedItemPrice}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center bg-[#f6e7d2] rounded-full border border-[#791216]/20">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 text-[#791216] hover:text-[#b82324] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-semibold text-[#791216]">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 text-[#791216] hover:text-[#b82324] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-[#791216]/60 hover:text-[#b82324] transition-colors"
                      aria-label={t.cart.remove}
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white/50 backdrop-blur rounded-2xl p-6 md:p-8 shadow-sm border border-[#791216]/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-[#791216] text-lg mb-1">{t.cart.subtotal}</p>
            <p className="text-3xl font-bold text-[#b82324]" suppressHydrationWarning>
              {formattedTotal}
            </p>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full md:w-auto py-4 px-8 rounded-full font-bold text-lg text-[#f6e7d2] bg-[#b82324] hover:bg-[#791216] transition-colors shadow-md"
          >
            {t.cart.checkoutWhatsApp}
          </button>
        </div>

        <div className="mt-6 flex justify-between items-center gap-4 font-bold">
          <Link
            href={`/${language}/market`}
            className="text-[#b82324] hover:text-[#791216] underline transition-colors"
          >
            {t.cart.continueShopping}
          </Link>
          <button
            onClick={clearCart}
            className="text-[#791216]/70 hover:text-[#b82324] transition-colors"
          >
            {t.cart.clearCart}
          </button>
        </div>
      </div>
    </div>
  );
}

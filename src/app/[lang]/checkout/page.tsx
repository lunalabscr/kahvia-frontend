"use client";

import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { urlFor } from "@/sanity/image";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Minus, Plus, Trash2 } from "lucide-react";
import CupsBadge from "@/components/ui/CupsBadge";
import SiteHeader from "@/components/SiteHeader";
import { pill } from "@/components/ui/pill";
import { whatsappUrl } from "@/lib/whatsapp";
import type { CartItem } from "@/context/CartContext";
import { useEffect } from "react";
import { formatOptions, toGa4Item } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import type { SanityImageSource } from "@sanity/image-url";

const STEP_BUTTON =
  "flex size-[46px] items-center justify-center disabled:opacity-40";

function CartRow({ item }: { item: CartItem }) {
  const { t } = useLanguage();
  const { cartLanguage, updateQuantity, removeItem } = useCart();
  const isAccessory = item.type === "equipment";

  return (
    <article className="flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-dt-espresso py-5">
      <div
        className={`relative size-24 shrink-0 overflow-hidden rounded-[22px] ${isAccessory ? "bg-dt-stone" : "bg-dt-cream"}`}
      >
        {item.image ? (
          <Image
            src={urlFor(item.image as SanityImageSource)
              .width(240)
              .url()}
            alt=""
            fill
            sizes="96px"
            className={`object-contain p-2.5 ${isAccessory ? "mix-blend-multiply" : ""}`}
          />
        ) : null}
      </div>
      <div className="min-w-0 flex-[1_1_170px]">
        <h2 className="text-[17px] leading-tight font-bold">{item.name}</h2>
        <p className="mt-1.5 text-[15px] leading-[1.45] text-dt-wine">
          {item.options.length > 0
            ? formatOptions(t, item.options)
            : t.market.categories[item.category]}
        </p>
      </div>
      <div className="flex flex-[1_1_260px] items-center justify-between gap-3.5">
        <div
          role="group"
          aria-label={t.cart.quantity.replace("{name}", item.name)}
          className="flex items-center rounded-full border-2 border-dt-espresso"
        >
          <button
            type="button"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
            className={STEP_BUTTON}
            aria-label={t.cart.decrease}
          >
            <Minus size={18} aria-hidden />
          </button>
          <span
            aria-live="polite"
            className="min-w-[22px] text-center font-bold"
          >
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className={STEP_BUTTON}
            aria-label={t.cart.increase}
          >
            <Plus size={18} aria-hidden />
          </button>
        </div>
        <strong className="text-[18px] whitespace-nowrap">
          {formatPrice(item.price * item.quantity, cartLanguage)}
        </strong>
        <button
          type="button"
          onClick={() => removeItem(item.id)}
          className="flex size-11 items-center justify-center text-dt-wine"
          aria-label={t.cart.remove.replace("{name}", item.name)}
        >
          <Trash2 size={20} aria-hidden />
        </button>
      </div>
    </article>
  );
}

function EmptyCart() {
  const { t, language } = useLanguage();

  return (
    <div className="px-page flex flex-col items-center pt-10 pb-[clamp(72px,6vw,96px)] text-center">
      <CupsBadge className="h-[170px]" />
      <h1 className="mt-7 font-titan text-[clamp(30px,2.6vw,38px)] leading-[1.04]">
        {t.cart.emptyCart}
      </h1>
      <p className="mt-3 mb-6 text-[17px]">{t.cart.emptyCartText}</p>
      <Link href={`/${language}/market`} className={pill("red")}>
        {t.cart.returnShop}
        <ArrowRight size={19} aria-hidden />
      </Link>
    </div>
  );
}

export default function CheckoutPage() {
  const { t, language } = useLanguage();
  const { cartItems, cartTotal, cartLanguage, clearCart } = useCart();

  // Prices were captured from documents in `cartLanguage`, so that — not the UI
  // language — is what decides the currency they are rendered in.
  const currency = cartLanguage === "es" ? "CRC" : "USD";

  // Trigger GA4 view_cart event on mount
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      typeof (window as any).gtag === "function"
    ) {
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
        const formattedPrice = formatPrice(
          item.price * item.quantity,
          cartLanguage,
        );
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
    if (
      typeof window !== "undefined" &&
      typeof (window as any).gtag === "function"
    ) {
      (window as any).gtag("event", "begin_checkout", {
        currency,
        value: cartTotal,
        items: cartItems.map(toGa4Item),
      });
    }

    // Keep the cart: if WhatsApp fails to open or the customer comes back to
    // change something, their order is still here.
    window.location.href = whatsappUrl(message);
  };

  if (cartItems.length === 0) {
    return (
      <>
        <SiteHeader />
        <EmptyCart />
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <div className="px-page pt-5 pb-[clamp(64px,5vw,84px)]">
        <h1 className="font-titan text-[clamp(32px,2.6vw,38px)] leading-[1.04]">
          {t.cart.title}
        </h1>
        <div className="mt-[clamp(20px,2.2vw,32px)] grid items-start gap-x-[clamp(28px,4vw,56px)] gap-y-9 desk:grid-cols-[1.8fr_minmax(320px,1fr)]">
          <div className="min-w-0">
            <div className="border-b border-dt-espresso">
              {cartItems.map((item) => (
                <CartRow key={item.id} item={item} />
              ))}
            </div>
            <div className="mt-[18px] flex flex-wrap justify-between gap-x-6 gap-y-2">
              <Link href={`/${language}/market`} className="text-link">
                {t.cart.continueShopping}
                <ArrowRight size={19} aria-hidden />
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="text-link text-dt-wine"
              >
                {t.cart.clearCart}
              </button>
            </div>
          </div>
          <aside className="rounded-panel min-w-0 bg-dt-blush p-[clamp(22px,2.2vw,32px)]">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[18px] font-bold">{t.cart.total}</span>
              <strong
                aria-live="polite"
                className="text-[26px] tracking-tight whitespace-nowrap"
              >
                {formattedTotal}
              </strong>
            </div>
            <p className="mt-3.5 mb-5 text-[15px] leading-normal">
              {t.cart.explanation}
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className={`${pill("red")} w-full`}
            >
              {t.cart.checkoutWhatsApp}
              <MessageCircle size={20} aria-hidden />
            </button>
          </aside>
        </div>
      </div>
    </>
  );
}

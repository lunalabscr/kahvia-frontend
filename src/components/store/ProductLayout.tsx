"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { PortableText, type PortableTextBlock } from "@portabletext/react";
import { ArrowLeft, MessageCircle, ShoppingBag } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import RelatedItems from "@/components/store/RelatedItems";
import ShippingInfo from "@/components/ui/ShippingInfo";
import TastingNotes from "@/components/ui/TastingNotes";
import { pill } from "@/components/ui/pill";
import { useLanguage } from "@/context/LanguageContext";
import type { ShopSettings } from "@/interfaces/home";
import type { MarketItem } from "@/interfaces/market";
import { formatPrice } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

interface ProductLayoutProps {
  name: string;
  byline?: string;
  tastingNotes?: string[];
  price: number;
  body?: PortableTextBlock[] | string;
  inStock: boolean;
  onAdd: () => void;
  whatsappMessage: string;
  specs: { label: string; value?: string }[];
  settings: ShopSettings;
  relatedItems: MarketItem[];
  gallery: ReactNode;
  /** Size, roast and grind, where the product has them. */
  options?: ReactNode;
  showRoast?: boolean;
}

/** Shared by the coffee, accessory and kit pages. */
export default function ProductLayout({
  name,
  byline,
  tastingNotes,
  price,
  body,
  inStock,
  onAdd,
  whatsappMessage,
  specs,
  settings,
  relatedItems,
  gallery,
  options,
  showRoast,
}: ProductLayoutProps) {
  const { t, language } = useLanguage();
  const formattedPrice = formatPrice(price, language);
  const filledSpecs = specs.filter((spec) => spec.value);

  return (
    <>
      <SiteHeader />
      <div className="px-page pt-2.5 pb-3.5">
        <Link href={`/${language}/market`} className="text-link text-[17px]">
          <ArrowLeft size={19} aria-hidden />
          {t.product.back}
        </Link>
      </div>
      <article className="px-page grid items-start gap-[clamp(28px,4vw,56px)] pt-2 desk:grid-cols-[0.9fr_1fr]">
        <div className="min-w-0 desk:sticky desk:top-[calc(var(--header)+20px)]">
          {gallery}
        </div>
        <div className="min-w-0">
          <h1 className="text-section">{name}</h1>
          {byline && (
            <p className="mt-3.5 text-[18px] leading-[1.45] text-dt-wine">
              {byline}
            </p>
          )}
          <TastingNotes
            notes={tastingNotes}
            label={t.season.tastingNotes}
            className="mt-4"
          />
          <strong
            aria-live="polite"
            className="mt-5 block text-[clamp(30px,2.3vw,32px)] leading-[1.1] tracking-tight"
          >
            {formattedPrice}
          </strong>
          {body && (
            <div className="mt-5 max-w-[32em] space-y-3 text-[18px] leading-[1.55]">
              {typeof body === "string" ? (
                <p>{body}</p>
              ) : (
                <PortableText value={body} />
              )}
            </div>
          )}
          {options && (
            <div className="mt-7 flex flex-col gap-[22px]">{options}</div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onAdd}
              disabled={!inStock}
              className={`${pill("red")} flex-[1_1_230px]`}
            >
              {inStock
                ? `${t.cart.addToCart} · ${formattedPrice}`
                : t.market.soldOut}
              <ShoppingBag size={19} aria-hidden />
            </button>
            <a
              href={whatsappUrl(whatsappMessage)}
              className={`${pill("outline")} flex-[1_1_310px]`}
            >
              {t.product.askWhatsApp}
              <MessageCircle size={19} aria-hidden />
            </a>
          </div>
          <ShippingInfo
            settings={settings}
            language={language}
            t={t}
            showRoast={showRoast}
            className="mt-[30px] flex flex-col gap-4"
          />
          {filledSpecs.length > 0 && (
            <dl className="mt-10 border-b-2 border-dt-espresso">
              {filledSpecs.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex gap-4 border-t-2 border-dt-espresso py-3.5 text-[17px] leading-[1.35]"
                >
                  <dt className="flex-[0_0_38%] font-bold">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </article>
      <RelatedItems items={relatedItems} />
      {relatedItems.length === 0 && <div className="pb-section" />}
    </>
  );
}

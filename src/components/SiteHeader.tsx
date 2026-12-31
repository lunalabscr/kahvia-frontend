"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import logo from "@/assets/images/home/logo.svg";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

const LINKS = [
  { key: "market", path: "/market" },
  { key: "producers", path: "/producers" },
  { key: "blog", path: "/blog" },
  { key: "about", path: "#about" },
  { key: "visit", path: "#visit" },
] as const;

/** Detail pages light up the section they belong to. */
const SECTION_OF: Record<string, string> = {
  product: "market",
  equipment: "market",
  kit: "market",
  producer: "producers",
  post: "blog",
};

function CartLink() {
  const { t, language } = useLanguage();
  const { cartCount } = useCart();

  return (
    <Link
      href={`/${language}/checkout`}
      aria-label={
        cartCount > 0
          ? t.cart.count.replace("{count}", String(cartCount))
          : t.nav.cart
      }
      className="relative flex size-12 items-center justify-center rounded-full bg-dt-cream text-dt-espresso"
    >
      <ShoppingBag size={20} aria-hidden />
      {cartCount > 0 && (
        <span className="absolute -top-[5px] -right-[5px] flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-dt-espresso px-1.5 text-[13px] font-bold text-dt-cream">
          {cartCount}
        </span>
      )}
    </Link>
  );
}

/** The red panel with the logo and navigation. A page's hero goes inside it. */
export default function SiteHeader({ children }: { children?: ReactNode }) {
  const { t, language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const section = usePathname().split("/")[2] ?? "";
  const currentSection = SECTION_OF[section] ?? section;

  const links = LINKS.map(({ key, path }) => (
    <Link
      key={key}
      href={`/${language}${path}`}
      aria-current={currentSection === key ? "page" : undefined}
      onClick={() => setIsOpen(false)}
      className="text-link decoration-2 underline-offset-[6px] aria-[current=page]:underline"
    >
      {t.nav[key]}
    </Link>
  ));

  return (
    <section className="m-frame rounded-panel overflow-hidden bg-dt-red text-dt-cream">
      <header className="px-page relative z-10 flex h-[100px] items-center justify-between gap-5">
        <Link href={`/${language}`} aria-label={t.nav.home}>
          <Image src={logo} alt="Dos Tazas" className="h-[68px] w-auto" priority />
        </Link>
        <nav
          aria-label={t.nav.main}
          className="hidden gap-[clamp(18px,2.4vw,36px)] text-[15px] desk:flex"
        >
          {links}
        </nav>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLanguage(language === "es" ? "en" : "es")}
            aria-label={t.nav.switchLanguage}
            className="h-11 min-w-11 text-[15px] font-bold"
          >
            {t.nav.switchLanguageShort}
          </button>
          <CartLink />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="flex size-12 items-center justify-center rounded-full bg-dt-espresso desk:hidden"
          >
            {isOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </header>
      <nav
        id="mobile-nav"
        aria-label={t.nav.main}
        hidden={!isOpen}
        className="px-page pb-7 text-[22px] desk:hidden"
      >
        <div className="flex flex-col items-start gap-1">{links}</div>
      </nav>
      {children}
    </section>
  );
}

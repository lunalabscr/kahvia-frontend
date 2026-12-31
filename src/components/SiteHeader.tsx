"use client";

import { useEffect, useState, type ReactNode } from "react";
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

function useIsScrolled(): boolean {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return isScrolled;
}

interface SiteHeaderProps {
  children?: ReactNode;
  /** Color around the panel. */
  frameClassName?: string;
  /** Makes the panel fill the screen. */
  isFullScreen?: boolean;
}

/**
 * The red panel with the logo and navigation, which follow the page as a compact
 * bar. A page's hero goes inside the panel.
 */
export default function SiteHeader({
  children,
  frameClassName = "",
  isFullScreen = false,
}: SiteHeaderProps) {
  const { t, language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const isScrolled = useIsScrolled();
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
    <>
      {/* No height of its own, so the panel starts at the top of the page. */}
      <div className="sticky top-(--frame) z-40 h-0 px-(--frame)">
        <div
          className={`rounded-panel bg-dt-red text-dt-cream transition-shadow duration-200 ${isScrolled ? "shadow-lg shadow-dt-espresso/25" : ""}`}
        >
          <header
            className={`px-page flex items-center justify-between gap-5 transition-[height] duration-200 ${isScrolled ? "h-20" : "h-[88px] desk:h-[100px]"}`}
          >
            <Link href={`/${language}`} aria-label={t.nav.home}>
              <Image
                src={logo}
                alt="Dos Tazas"
                className={`w-auto transition-[height] duration-200 ${isScrolled ? "h-[60px]" : "h-[68px]"}`}
                priority
              />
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
                {isOpen ? (
                  <X size={20} aria-hidden />
                ) : (
                  <Menu size={20} aria-hidden />
                )}
              </button>
            </div>
          </header>
          <nav
            id="mobile-nav"
            aria-label={t.nav.main}
            hidden={!isOpen}
            className="px-page max-h-[calc(100dvh-120px)] overflow-y-auto pb-7 text-[22px] desk:hidden"
          >
            <div className="flex flex-col items-start gap-1">{links}</div>
          </nav>
        </div>
      </div>
      <div className={`p-frame ${frameClassName}`}>
        <section
          className={`rounded-panel relative overflow-hidden bg-dt-red pt-[88px] desk:pt-[100px] text-dt-cream ${isFullScreen ? "flex min-h-[calc(100svh-2*var(--frame))] flex-col" : ""}`}
        >
          {children}
        </section>
      </div>
    </>
  );
}

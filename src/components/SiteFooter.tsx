"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/assets/images/home/logo.svg";
import { useLanguage } from "@/context/LanguageContext";

const LINK_CLASS =
  "inline-flex min-h-11 items-center hover:underline underline-offset-[6px]";

export default function SiteFooter() {
  const { t, language } = useLanguage();
  if (usePathname().endsWith("/socials")) return null;

  return (
    <footer className="bg-dt-espresso px-[clamp(20px,5vw,64px)] pt-14 pb-10 text-dt-cream">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-8">
        <Image src={logo} alt="Dos Tazas" className="h-[104px] w-auto" />
        <nav aria-label={t.nav.footer} className="flex flex-wrap gap-x-7 gap-y-1">
          <Link href={`/${language}/market`} className={LINK_CLASS}>
            {t.nav.market}
          </Link>
          <Link href={`/${language}/producers`} className={LINK_CLASS}>
            {t.nav.producers}
          </Link>
          <Link href={`/${language}/blog`} className={LINK_CLASS}>
            {t.nav.blog}
          </Link>
          <Link href={`/${language}/locations`} className={LINK_CLASS}>
            {t.nav.locations}
          </Link>
          <a href="https://www.instagram.com/dostazascafe/" className={LINK_CLASS}>
            Instagram
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61588219114974"
            className={LINK_CLASS}
          >
            Facebook
          </a>
        </nav>
      </div>
      <p className="mx-auto max-w-[1200px] pt-7 text-sm">
        © {new Date().getFullYear()} Dos Tazas
      </p>
    </footer>
  );
}

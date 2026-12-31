"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { pill } from "@/components/ui/pill";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t, language } = useLanguage();

  return (
    <>
      <PageHeader title={t.notFound.title} subtitle={t.notFound.subtitle} />
      <div className="px-page pt-6 pb-section">
        <Link href={`/${language}/market`} className={pill("red")}>
          {t.notFound.cta}
          <ArrowRight size={19} aria-hidden />
        </Link>
      </div>
    </>
  );
}

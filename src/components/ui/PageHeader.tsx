import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Decoration for the corner opposite the title. */
  art?: ReactNode;
}

/** The red panel that opens every page but the home and the product pages. */
export default function PageHeader({ title, subtitle, art }: PageHeaderProps) {
  return (
    <SiteHeader>
      <div className="px-page relative pt-[clamp(8px,1.4vw,24px)] pb-[clamp(36px,4.4vw,68px)]">
        <h1 className="text-page">{title}</h1>
        {subtitle && (
          <p className="mt-[18px] max-w-[11.5em] text-[clamp(18px,1.7vw,24px)] leading-snug desk:max-w-[32em]">
            {subtitle}
          </p>
        )}
        {art}
      </div>
    </SiteHeader>
  );
}

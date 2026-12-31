import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  link?: { href: string; label: string };
}

export default function SectionHeading({
  title,
  subtitle,
  link,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3.5">
      <div className="min-w-0 flex-[1_1_320px]">
        <h2 className="text-section">{title}</h2>
        {subtitle && (
          <p className="mt-3 max-w-[34em] text-[clamp(17px,1.45vw,20px)] leading-normal text-dt-wine">
            {subtitle}
          </p>
        )}
      </div>
      {link && (
        <Link href={link.href} className="text-link text-[17px]">
          {link.label}
          <ArrowRight size={19} aria-hidden />
        </Link>
      )}
    </div>
  );
}

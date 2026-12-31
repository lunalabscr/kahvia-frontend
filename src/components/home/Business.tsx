import Image from "next/image";
import { MessageCircle } from "lucide-react";
import roaster from "@/assets/images/home/roaster.webp";
import { pill } from "@/components/ui/pill";
import type { Translation } from "@/i18n/translations";
import type { HomeSection } from "@/interfaces/home";
import { whatsappUrl } from "@/lib/whatsapp";
import { urlFor } from "@/sanity/image";

interface BusinessProps {
  section: HomeSection;
  t: Translation;
}

export default function Business({ section, t }: BusinessProps) {
  const { image } = section;

  return (
    <section
      id="business"
      className="px-[clamp(8px,1vw,16px)] pb-[clamp(56px,7vw,112px)]"
    >
      <div className="rounded-panel flex overflow-hidden bg-dt-espresso text-dt-cream">
        <div className="px-page flex min-w-0 flex-1 flex-col items-start justify-center py-[clamp(36px,4.4vw,68px)]">
          <h2 className="text-section">
            {section.title || t.home.business.title}
          </h2>
          <p className="mt-5 mb-[26px] max-w-[27em] text-[18px] leading-[1.55]">
            {section.text || t.home.business.text}
          </p>
          <a
            href={whatsappUrl(t.home.business.message)}
            className={pill("cream")}
          >
            {t.home.business.cta}
            <MessageCircle size={19} aria-hidden />
          </a>
        </div>
        <div className="relative hidden min-h-[clamp(360px,34vw,520px)] flex-1 desk:block">
          <Image
            src={image ? urlFor(image).width(1500).url() : roaster}
            alt={image?.alt || t.home.business.imageAlt}
            fill
            sizes="50vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
      </div>
    </section>
  );
}

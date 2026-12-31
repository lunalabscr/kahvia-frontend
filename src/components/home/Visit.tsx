import Image from "next/image";
import {
  Bike,
  Clock,
  MapPin,
  MessageCircle,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import cafeNight from "@/assets/images/home/cafe-night.webp";
import { pill } from "@/components/ui/pill";
import type { Language, Translation } from "@/i18n/translations";
import type { HomeSection, ShopSettings } from "@/interfaces/home";
import { joinList } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import type { HomeData } from "@/sanity/home";
import { urlFor } from "@/sanity/image";

interface VisitProps {
  section: HomeSection;
  settings: ShopSettings;
  resellers: HomeData["resellers"];
  language: Language;
  t: Translation;
}

interface Fact {
  icon: LucideIcon;
  title: string;
  text: string;
}

function visitFacts({ settings, resellers, language, t }: VisitProps): Fact[] {
  return [
    { icon: MapPin, title: settings.place, text: settings.region },
    { icon: Clock, title: settings.mainHours, text: settings.otherHours },
    {
      icon: Bike,
      title: t.home.visit.express,
      text: joinList(settings.expressZones, language),
    },
    ...resellers.map(({ name, address, city }) => ({
      icon: ShoppingBag,
      // They are stored as "Dos Tazas: El Pueblo".
      title: t.home.visit.alsoAt.replace(
        "{name}",
        name.replace(/^Dos Tazas:\s*/, ""),
      ),
      text: address ?? city,
    })),
  ];
}

export default function Visit(props: VisitProps) {
  const { section, settings, t } = props;
  const { image } = section;

  return (
    <section id="visit" className="p-[clamp(8px,1vw,16px)] pt-0">
      <div className="rounded-panel grid overflow-hidden bg-dt-red text-dt-cream desk:grid-cols-2">
        <div className="px-page py-[clamp(44px,3.4vw,52px)]">
          <h2 className="text-section">
            {section.title || t.home.visit.title}
          </h2>
          <ul className="mt-9 flex flex-col gap-6 desk:mt-6 desk:gap-4">
            {visitFacts(props).map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3.5">
                <Icon size={23} aria-hidden className="shrink-0" />
                <div>
                  <strong className="block text-[18px] leading-[1.35]">
                    {title}
                  </strong>
                  <span className="mt-1 block text-[17px] leading-normal">
                    {text}
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap desk:mt-7 gap-3">
            <a href={settings.mapsUrl} className={pill("cream")}>
              {t.home.visit.directions}
              <MapPin size={19} aria-hidden />
            </a>
            <a
              href={whatsappUrl(t.contact.whatsappBaseMessage)}
              className={pill("espresso")}
            >
              WhatsApp
              <MessageCircle size={19} aria-hidden />
            </a>
          </div>
        </div>
        <div className="relative min-h-[400px] desk:min-h-[clamp(320px,29vw,420px)]">
          <Image
            src={image ? urlFor(image).width(1300).url() : cafeNight}
            alt={image?.alt || t.home.visit.imageAlt}
            fill
            sizes="(min-width: 860px) 50vw, 100vw"
            className="object-cover object-[60%_62%]"
          />
        </div>
      </div>
    </section>
  );
}

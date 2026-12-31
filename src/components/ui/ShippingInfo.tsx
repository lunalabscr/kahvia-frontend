import { Flame, Truck, type LucideIcon } from "lucide-react";
import type { Translation } from "@/i18n/translations";
import type { ShopSettings } from "@/interfaces/home";

interface ShippingInfoProps {
  settings: ShopSettings;
  t: Translation;
  /** Accessories are not roasted, so their pages only talk about delivery. */
  showRoast?: boolean;
  className?: string;
}

interface Fact {
  icon: LucideIcon;
  title: string;
  text: string;
}

function shippingFacts({
  settings,
  t,
  showRoast = true,
}: ShippingInfoProps): Fact[] {
  const { roastDay, shippingDetail } = settings;
  const facts: Fact[] = [];

  if (showRoast) {
    facts.push({
      icon: Flame,
      title: roastDay
        ? t.shipping.roastDay.replace("{day}", roastDay)
        : t.shipping.smallBatches,
      text: roastDay ? t.shipping.freshSmallBatches : t.shipping.fresh,
    });
  }
  facts.push({
    icon: Truck,
    title: t.shipping.national,
    text: shippingDetail,
  });
  return facts;
}

export default function ShippingInfo(props: ShippingInfoProps) {
  return (
    <ul className={props.className}>
      {shippingFacts(props).map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-3.5">
          <Icon size={24} aria-hidden className="shrink-0 text-dt-red" />
          <div>
            <strong className="block text-[18px] leading-[1.35]">
              {title}
            </strong>
            <span className="mt-[3px] block leading-[1.45]">{text}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

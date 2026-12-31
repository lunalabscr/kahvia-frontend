import { smallPill } from "@/components/ui/pill";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

import { MapPin, Phone, Globe } from "lucide-react";
import type { PointOfSale } from "@/interfaces/pos";

interface LocationCardProps {
  location: PointOfSale;
}

export default function LocationCard({ location }: LocationCardProps) {
  const { t } = useLanguage();

  return (
    <article className="rounded-panel flex h-full flex-col overflow-hidden bg-dt-cream">
      {location.imageUrl && (
        <div className="relative h-56">
          <Image
            src={location.imageUrl}
            alt=""
            fill
            sizes="(min-width: 860px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex grow flex-col items-start p-[clamp(22px,2.6vw,40px)]">
        <p className="text-dt-wine">
          {[t.locations.filters[location.type], location.city]
            .filter(Boolean)
            .join(", ")}
        </p>
        <h2 className="mt-1.5 text-[clamp(20px,1.8vw,27px)] leading-tight font-bold">
          {location.name}
        </h2>
        {location.description && (
          <p className="mt-3 leading-normal">{location.description}</p>
        )}
        {location.address && (
          <p className="mt-3 flex gap-2.5">
            <MapPin size={20} aria-hidden className="shrink-0" />
            {location.address}
          </p>
        )}
        {location.phone && (
          <a href={`tel:${location.phone}`} className="text-link mt-1">
            <Phone size={20} aria-hidden />
            {location.phone}
          </a>
        )}
        {location.website && (
          <a href={location.website} className="text-link">
            <Globe size={20} aria-hidden />
            {t.locations.visitWebsite}
          </a>
        )}
        {location.googleMapsUrl && (
          <div className="mt-auto pt-5">
            <a href={location.googleMapsUrl} className={smallPill("red")}>
              {t.locations.getDirections}
              <MapPin size={18} aria-hidden />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

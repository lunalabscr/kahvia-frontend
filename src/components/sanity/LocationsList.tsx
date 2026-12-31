"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import LocationCard from "./LocationCard";
import type { PointOfSale } from "@/interfaces/pos";

interface LocationsListProps {
  initialLocations: PointOfSale[];
}

export default function LocationsList({
  initialLocations,
}: LocationsListProps) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<"all" | PointOfSale["type"]>("all");

  const types = [...new Set(initialLocations.map(({ type }) => type))];
  const visible = initialLocations.filter(
    ({ type }) => filter === "all" || type === filter,
  );

  if (initialLocations.length === 0) {
    return (
      <>
        <h2 className="text-[24px] font-bold">{t.locations.emptyTitle}</h2>
        <p className="mt-2 text-[18px]">{t.locations.emptySubtitle}</p>
      </>
    );
  }

  return (
    <>
      {types.length > 1 && (
        <div className="mb-7 flex flex-wrap gap-2.5">
          {(["all", ...types] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className="min-h-12 rounded-full border-2 border-dt-espresso px-[18px] font-bold aria-pressed:bg-dt-espresso aria-pressed:text-dt-cream"
            >
              {t.locations.filters[option]}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-[clamp(12px,1.6vw,24px)] desk:grid-cols-2">
        {visible.map((location) => (
          <LocationCard key={location._id} location={location} />
        ))}
      </div>
    </>
  );
}

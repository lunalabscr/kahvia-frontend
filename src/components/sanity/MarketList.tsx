"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import MarketGrid from "@/components/sanity/MarketGrid";
import { MARKET_CATEGORIES } from "@/interfaces/market";
import type { MarketCategory, MarketItem } from "@/interfaces/market";

interface MarketListProps {
  initialItems: MarketItem[];
}

export default function MarketList({ initialItems }: MarketListProps) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<"all" | MarketCategory>("all");

  const filteredItems =
    filter === "all"
      ? initialItems
      : initialItems.filter((item) => item.category === filter);

  const filterOptions: Array<"all" | MarketCategory> = [
    "all",
    ...MARKET_CATEGORIES,
  ];

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {filterOptions.map((option) => (
          <button
            key={option}
            onClick={() => setFilter(option)}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 ${
              filter === option
                ? "bg-[#791216] text-[#f6e7d2] shadow-md"
                : "bg-white/50 text-[#791216] hover:bg-white hover:shadow-sm"
            }`}
          >
            {t.market.filters[option]}
          </button>
        ))}
      </div>

      {/* Grid List */}
      {filteredItems.length > 0 ? (
        <MarketGrid items={filteredItems} />
      ) : (
        /* Empty State */
        <div className="text-center py-20 px-4 bg-white/30 rounded-2xl border border-[#b82324]/20">
          <h3 className="text-2xl font-bold text-[#b82324] mb-2 font-titan">
            {t.market.emptyTitle}
          </h3>
          <p className="text-[#791216]/80 max-w-md mx-auto">
            {t.market.emptySubtitle}
          </p>
          <button
            onClick={() => setFilter("all")}
            className="mt-6 px-6 py-2 bg-[#b82324] text-[#f6e7d2] rounded-full font-bold hover:bg-[#791216] transition-colors"
          >
            {t.market.filters.all}
          </button>
        </div>
      )}
    </div>
  );
}

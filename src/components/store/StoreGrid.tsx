"use client";

import { useEffect, useState } from "react";
import StoreCard, { KitBanner } from "@/components/store/StoreCard";
import { useLanguage } from "@/context/LanguageContext";
import {
  MARKET_GROUPS,
  marketGroup,
  type MarketGroup,
  type MarketItem,
} from "@/interfaces/market";

type Filter = MarketGroup | "all";

/** Lets links such as "Ver todos los cafés" open the store already filtered. */
const FILTER_PARAM = "tipo";

export default function StoreGrid({ items }: { items: MarketItem[] }) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");

  const inGroup = (group: Filter) =>
    group === "all"
      ? items
      : items.filter((item) => marketGroup(item.category) === group);

  // Read after mount so the page itself stays static.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get(FILTER_PARAM);
    const group = MARKET_GROUPS.find((candidate) => candidate === param);
    if (group) setFilter(group);
  }, []);

  const filters = (["all", "coffee", "accessories", "kits"] as const).filter(
    (group) => inGroup(group).length > 0,
  );
  const visible = inGroup(filter);

  return (
    <>
      <div className="sticky top-(--header) z-20 bg-white py-3">
        <div
          role="group"
          aria-label={t.market.filterLabel}
          className="px-page flex gap-1.5 overflow-x-auto py-1 [scrollbar-width:none] desk:gap-2.5"
        >
          {filters.map((group) => (
            <button
              key={group}
              type="button"
              aria-pressed={filter === group}
              onClick={() => setFilter(group)}
              className="min-h-12 shrink-0 rounded-full border-2 border-dt-espresso bg-white px-3 text-[15px] font-bold whitespace-nowrap aria-pressed:bg-dt-espresso aria-pressed:text-dt-cream desk:px-[22px] desk:text-[17px]"
            >
              {t.market.filters[group]}{" "}
              <span className="font-normal">{inGroup(group).length}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="px-page pt-5 pb-[clamp(64px,8vw,120px)]">
        {visible.length === 0 ? (
          <p className="text-[18px]">{t.market.empty}</p>
        ) : (
          <div className="grid grid-flow-dense grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-x-3.5 gap-y-[34px] desk:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] desk:gap-x-[clamp(16px,1.8vw,28px)] desk:gap-y-[clamp(44px,4.4vw,68px)]">
            {visible.map((item) =>
              item._type === "kit" ? (
                <KitBanner key={item._id} item={item} />
              ) : (
                <StoreCard key={item._id} item={item} />
              ),
            )}
          </div>
        )}
      </div>
    </>
  );
}

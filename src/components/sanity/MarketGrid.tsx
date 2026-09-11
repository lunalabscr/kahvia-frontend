import MarketCard from "@/components/sanity/MarketCard";
import type { MarketItem } from "@/interfaces/market";

interface MarketGridProps {
  items: MarketItem[];
  title?: string;
}

export default function MarketGrid({ items, title }: MarketGridProps) {
  if (items.length === 0) return null;

  return (
    <section>
      {title && (
        <h2 className="text-3xl font-titan font-bold text-[#b82324] mb-8">
          {title}
        </h2>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <MarketCard key={item._id} item={item} />
        ))}
      </div>
    </section>
  );
}

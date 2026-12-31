import type { Translation } from "@/i18n/translations";
import type { Product } from "@/interfaces/product";

interface SeasonFactsProps {
  coffee: Product;
  t: Translation;
}

/** The strip under the seasonal hero. Only shows what is filled in Sanity. */
export default function SeasonFacts({ coffee, t }: SeasonFactsProps) {
  const facts = [
    { label: t.season.farm, value: coffee.producer },
    { label: t.season.origin, value: coffee.origin },
    {
      label: t.season.altitude,
      value: coffee.altitude && `${coffee.altitude} ${t.product.altitudeUnit}`,
    },
    { label: t.season.process, value: coffee.process },
    { label: t.season.variety, value: coffee.variety },
    { label: t.season.roast, value: coffee.roastLevel },
  ].filter((fact) => fact.value);

  if (facts.length === 0) return null;

  return (
    <dl className="px-page grid grid-cols-2 gap-x-7 gap-y-[22px] bg-dt-cream py-7 desk:pt-3 desk:pb-6 desk:flex">
      {facts.map(({ label, value }) => (
        <div key={label} className="min-w-0 desk:flex-1">
          <dt className="text-sm font-bold text-dt-wine">{label}</dt>
          <dd className="mt-1.5 text-[clamp(18px,1.4vw,19px)] leading-tight font-bold">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

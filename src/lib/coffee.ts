import type { Language } from "@/i18n/translations";
import type { Product } from "@/interfaces/product";

/** Opens a coffee's page with the size already chosen. */
export const SIZE_PARAM = "size";

/** "Blend de Don Elí, honey o natural. Tueste medio." from whichever fields are filled. */
export function coffeeSummary(coffee: Product, language: Language): string {
  const { variety, producer, process, roastLevel } = coffee;
  const from = language === "es" ? "de" : "from";
  const source =
    variety && producer
      ? `${variety} ${from} ${producer}`
      : (variety ?? producer);
  const origin = [source, source ? process?.toLowerCase() : process]
    .filter(Boolean)
    .join(", ");
  const roast =
    roastLevel &&
    (language === "es"
      ? `Tueste ${roastLevel.toLowerCase()}`
      : `${roastLevel} roast`);
  return [origin, roast]
    .filter(Boolean)
    .map((sentence) => `${sentence}.`)
    .join(" ");
}

/** "250g" is how it is stored; "250 g" is how it is read. */
export function formatWeight(weight: string): string {
  return weight.replace(/^(\d+)\s*(k?g)$/i, "$1 $2");
}

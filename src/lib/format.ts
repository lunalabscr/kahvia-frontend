import type { Language } from "@/i18n/translations";

const formatters: Partial<Record<Language, Intl.NumberFormat>> = {};

/**
 * Formats a price for the given language.
 *
 * Prices live on per-language Sanity documents: the English document carries the
 * USD amount, the Spanish one carries the colones amount. So the language of the
 * document the price came from is what picks the currency — never the UI language
 * on its own.
 */
export function formatPrice(amount: number, language: Language): string {
  let formatter = formatters[language];
  if (!formatter) {
    formatter = new Intl.NumberFormat(
      language === "es" ? "es-CR" : "en-US",
      {
        style: "currency",
        currency: language === "es" ? "CRC" : "USD",
        // Colones are never charged in céntimos, so ",00" is only noise.
        ...(language === "es" ? { maximumFractionDigits: 0 } : {}),
      },
    );
    formatters[language] = formatter;
  }
  return formatter.format(amount);
}

/** "Santa Clara, Florencia y Ciudad Quesada" */
export function joinList(items: string[], language: Language): string {
  return new Intl.ListFormat(language, { type: "conjunction" }).format(items);
}

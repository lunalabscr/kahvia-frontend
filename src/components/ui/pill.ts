const BASE =
  "inline-flex items-center justify-center gap-3 min-h-[58px] desk:min-h-[50px] px-[30px] desk:px-6 py-3 rounded-full text-[17px] desk:text-base leading-tight font-bold text-center transition-transform motion-safe:hover:-translate-y-0.5 disabled:opacity-55 disabled:hover:translate-y-0";

const COLORS = {
  red: "bg-dt-red text-white",
  cream: "bg-dt-cream text-dt-espresso",
  espresso: "bg-dt-espresso text-dt-cream",
  outline: "border-2 border-dt-espresso text-dt-espresso",
} as const;

/** Classes of the site's main buttons and button-like links. */
export function pill(color: keyof typeof COLORS): string {
  return `${BASE} ${COLORS[color]}`;
}

/** The smaller button of the store cards. */
export function smallPill(color: keyof typeof COLORS): string {
  return `inline-flex items-center gap-2.5 min-h-[50px] desk:min-h-[44px] px-[22px] desk:px-[18px] rounded-full font-bold transition-transform motion-safe:hover:-translate-y-0.5 ${COLORS[color]}`;
}

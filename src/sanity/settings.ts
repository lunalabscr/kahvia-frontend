import type { Language } from "@/i18n/translations";
import type { ShopSettings } from "@/interfaces/home";
import { client } from "@/sanity/client";

/** Used for any field left empty in "Horario y envíos". */
const DEFAULTS: Record<Language, ShopSettings> = {
  es: {
    place: "Plaza Ficus, Florencia",
    region: "San Carlos, Costa Rica",
    mapsUrl: "https://maps.app.goo.gl/vixSpavFbxtCo5xL7",
    mainHours: "Lunes a viernes, 10 AM a 6 PM",
    otherHours: "Sábado de 8 AM a 4 PM. Domingo cerrado.",
    expressZones: ["Santa Clara", "Florencia", "Ciudad Quesada"],
  },
  en: {
    place: "Plaza Ficus, Florencia",
    region: "San Carlos, Costa Rica",
    mapsUrl: "https://maps.app.goo.gl/vixSpavFbxtCo5xL7",
    mainHours: "Monday to Friday, 10 AM to 6 PM",
    otherHours: "Saturday 8 AM to 4 PM. Closed on Sunday.",
    expressZones: ["Santa Clara", "Florencia", "Ciudad Quesada"],
  },
};

export type SettingsDocument = {
  [Field in keyof ShopSettings]?: ShopSettings[Field] | null;
};

export const SETTINGS_QUERY = `*[_type == "shopSettings" && _id == "shopSettings-" + $lang][0]{
  place, region, mapsUrl, mainHours, otherHours,
  roastDay, expressZones, expressCost, nationalShipping
}`;

export function withDefaults(
  document: SettingsDocument | null,
  lang: Language,
): ShopSettings {
  const filled = Object.entries(document ?? {}).filter(([, value]) =>
    Array.isArray(value) ? value.length > 0 : Boolean(value),
  );
  return { ...DEFAULTS[lang], ...Object.fromEntries(filled) };
}

export async function getSettings(lang: Language): Promise<ShopSettings> {
  return withDefaults(
    await client.fetch<SettingsDocument | null>(SETTINGS_QUERY, { lang }),
    lang,
  );
}

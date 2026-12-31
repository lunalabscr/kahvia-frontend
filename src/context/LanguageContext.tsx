"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { useParams, useRouter, usePathname } from "next/navigation";
import { translations, type Language } from "../i18n/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (typeof translations)["en"];
}

/**
 * Where a language switch lands. Detail pages have a different slug per language,
 * so they fall back to their listing instead of dropping the visitor on the home page.
 */
const SECTION_AFTER_SWITCH: Record<string, string> = {
  product: "market",
  equipment: "market",
  kit: "market",
  market: "market",
  checkout: "checkout",
  post: "blog",
  blog: "blog",
  producer: "producers",
  producers: "producers",
  locations: "locations",
  menu: "menu",
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();

  const lang = params?.lang as string;

  // Validate language from URL, default to 'es' if invalid
  const initialLang: Language = lang === "es" || lang === "en" ? lang : "es";

  const [language, setLanguageState] = useState<Language>(initialLang);

  // Sync state if URL changes directly (e.g. user types in URL)
  useEffect(() => {
    const currentLang = lang === "es" || lang === "en" ? lang : "es";

    if (currentLang !== language) {
      setLanguageState(currentLang);
    }
  }, [lang, language]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("language", language);
      document.documentElement.lang = language;
    }
  }, [language]);

  const setLanguage = (newLang: Language) => {
    const section = SECTION_AFTER_SWITCH[pathname?.split("/")[2] ?? ""];
    router.push(section ? `/${newLang}/${section}` : `/${newLang}`);
  };

  const value = {
    language,
    setLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

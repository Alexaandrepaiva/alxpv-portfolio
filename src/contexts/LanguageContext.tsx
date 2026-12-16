"use client";
import { createContext, useContext, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Language, dictionaries } from "~/lib/locales";

type Locale = { language: Language; translations: typeof dictionaries.en };
const LanguageContext = createContext<Locale | null>(null);

export function LanguageProvider({
  children,
  ...locale
}: Locale & { children: ReactNode }) {
  return (
    <LanguageContext.Provider value={locale}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  const router = useRouter();
  if (!context) throw new Error("Missing LanguageProvider");
  function setLanguage(next: Language) {
    const { pathname, search, hash } = window.location;
    router.replace("/" + next + pathname.slice(3) + search + hash, {
      scroll: false,
    });
  }
  return { ...context, setLanguage };
}

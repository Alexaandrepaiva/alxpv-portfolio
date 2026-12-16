import { notFound } from "next/navigation";
import { en } from "~/translations/en";
import { es } from "~/translations/es";
import { pt } from "~/translations/pt";

export const languages = ["en", "pt", "es"] as const;
export type Language = (typeof languages)[number];
export const dictionaries = { en, pt, es };
export function languageOf(value: string): Language {
  const lang = languages.find((item) => item === value);
  if (!lang) notFound();
  return lang;
}

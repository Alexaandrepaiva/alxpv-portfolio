import type { Metadata } from "next";
import { dictionaries, languages, type Language } from "./locales";

export const siteURL = new URL(
  process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000"),
);
export function alternates(path: string) {
  return Object.fromEntries([
    ...languages.map((lang) => [
      lang,
      new URL("/" + lang + path, siteURL).href,
    ]),
    ["x-default", new URL("/en" + path, siteURL).href],
  ]);
}
export function pageMetadata(
  lang: Language,
  path: string,
  title: string,
  description: string,
  article?: { date: string; cover?: string },
): Metadata {
  const url = new URL("/" + lang + path, siteURL);
  const images = article?.cover ? [article.cover] : undefined;
  return {
    metadataBase: siteURL,
    title,
    description,
    alternates: { canonical: url, languages: alternates(path) },
    openGraph: {
      title,
      description,
      url,
      locale: { en: "en_US", pt: "pt_BR", es: "es_ES" }[lang],
      images,
      ...(article
        ? {
            type: "article",
            publishedTime: article.date,
            authors: [dictionaries[lang].hero.title],
          }
        : { type: "website" }),
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      images,
    },
  };
}

import type { MetadataRoute } from "next";
import { languages } from "~/lib/locales";
import { listArticles } from "~/lib/blog";
import { siteURL, alternates } from "~/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/blog", ...listArticles().map((a) => "/blog/" + a.slug)].flatMap(
    (path) =>
      languages.map((lang) => ({
        url: new URL("/" + lang + path, siteURL).href,
        alternates: { languages: alternates(path) },
      })),
  );
}

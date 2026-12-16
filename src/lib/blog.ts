import { readingMinutes } from "./reading";
import { DatabaseSync } from "node:sqlite";
import { join } from "node:path";
import { articleSchema } from "./article";

export type Article = ReturnType<typeof articleSchema.parse>;
type Summary = Omit<Article["en"], "paragraphs"> & { minutes: number };
export type ArticlePreview = Pick<Article, "slug" | "date" | "cover"> &
  Record<"en" | "es" | "pt", Summary>;

function readArticles(sql: string, ...params: (string | number)[]) {
  const db = new DatabaseSync(join(process.cwd(), "data/articles.sqlite"), {
    readOnly: true,
  });
  try {
    return db
      .prepare(sql)
      .all(...params)
      .map(({ slug, date, content }) => {
        const translations: unknown = JSON.parse(String(content));
        return articleSchema.parse({ slug, date, ...(translations as object) });
      });
  } finally {
    db.close();
  }
}

function summary({ title, topic, summary, paragraphs }: Article["en"]) {
  return { title, topic, summary, minutes: readingMinutes(paragraphs) };
}

export function listArticles(limit = -1): ArticlePreview[] {
  return readArticles(
    "SELECT * FROM articles ORDER BY date DESC, slug ASC LIMIT ?",
    limit,
  ).map(({ slug, date, cover, en, es, pt }) => ({
    slug,
    date,
    cover,
    en: summary(en),
    es: summary(es),
    pt: summary(pt),
  }));
}

export function getArticle(slug: string) {
  return readArticles("SELECT * FROM articles WHERE slug=?", slug)[0];
}

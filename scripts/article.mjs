import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { articleSchema } from "../src/lib/article.js";

const [, , command, value] = process.argv;
if (!value || !["save", "export"].includes(command)) {
  throw new Error("npm run article -- save article.json | export slug");
}
const db = new DatabaseSync("data/articles.sqlite");
try {
  db.exec(`CREATE TABLE IF NOT EXISTS articles (
    slug TEXT PRIMARY KEY,
    date TEXT NOT NULL,
    content TEXT NOT NULL CHECK(json_valid(content))
  ) STRICT`);
  if (command === "save") {
    const { slug, date, ...translations } = articleSchema.parse(
      JSON.parse(readFileSync(value, "utf8")),
    );
    db.prepare(
      `INSERT INTO articles VALUES (?, ?, ?)
      ON CONFLICT(slug) DO UPDATE SET date=excluded.date, content=excluded.content`,
    ).run(slug, date, JSON.stringify(translations));
    console.log(
      ["en", "pt", "es"].map((lang) => `/${lang}/blog/${slug}`).join("\n"),
    );
  } else {
    const row = db.prepare("SELECT * FROM articles WHERE slug=?").get(value);
    if (!row) throw new Error("Unknown slug");
    console.log(
      JSON.stringify(
        { slug: row.slug, date: row.date, ...JSON.parse(row.content) },
        null,
        2,
      ),
    );
  }
} finally {
  db.close();
}

import { BlogArchive } from "~/components/BlogArchive";
import { listArticles } from "~/lib/blog";
import { languageOf, dictionaries } from "~/lib/locales";
import { pageMetadata } from "~/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = languageOf((await params).lang);
  const t = dictionaries[lang];
  return pageMetadata(
    lang,
    "/blog",
    t.blog.title + " | " + t.hero.title,
    t.blog.subtitle,
  );
}
export default function BlogPage() {
  return <BlogArchive posts={listArticles()} />;
}

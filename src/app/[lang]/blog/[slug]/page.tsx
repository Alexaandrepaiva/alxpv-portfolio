import { notFound } from "next/navigation";
import { ArticleView } from "~/components/Blog";
import { getArticle, listArticles } from "~/lib/blog";
import { languageOf, dictionaries } from "~/lib/locales";
import { pageMetadata } from "~/lib/metadata";

type Props = { params: Promise<{ slug: string; lang: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return listArticles().map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug, lang: code } = await params;
  const lang = languageOf(code);
  const post = getArticle(slug);
  if (!post) notFound();
  return pageMetadata(
    lang,
    "/blog/" + slug,
    post[lang].title + " | " + dictionaries[lang].hero.title,
    post[lang].summary,
    post,
  );
}
export default async function ArticlePage({ params }: Props) {
  const post = getArticle((await params).slug);
  if (!post) notFound();
  return <ArticleView post={post} />;
}

import { notFound } from "next/navigation";
import { ArticleView } from "~/components/Blog";
import { getArticle, listArticles } from "~/lib/blog";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return listArticles().map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const post = getArticle((await params).slug);
  if (!post) notFound();
  return {
    title: post.en.title + " | Alexandre Paiva",
    description: post.en.summary,
  };
}
export default async function ArticlePage({ params }: Props) {
  const post = getArticle((await params).slug);
  if (!post) notFound();
  return <ArticleView post={post} />;
}

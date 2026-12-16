import { BlogArchive } from "~/components/BlogArchive";
import { listArticles } from "~/lib/blog";

export const metadata = { title: "Blog | Alexandre Paiva" };
export default function BlogPage() {
  return <BlogArchive posts={listArticles()} />;
}

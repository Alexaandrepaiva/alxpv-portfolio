"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "~/contexts/LanguageContext";
import type { Article, ArticlePreview } from "~/lib/blog";

function Byline({ post }: { post: ArticlePreview }) {
  const { language } = useLanguage();
  const date = new Intl.DateTimeFormat(language, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(post.date));
  return (
    <div className="caption flex flex-wrap items-center gap-x-3 gap-y-1">
      <time dateTime={post.date}>{date}</time>
      <span aria-hidden>/</span>
      {post[language].topic}
    </div>
  );
}

export function PostGrid({ posts }: { posts: ArticlePreview[] }) {
  const { language } = useLanguage();
  return (
    <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => {
        const text = post[language];
        return (
          <Link
            key={post.slug}
            href={"/blog/" + post.slug}
            className="group border-t py-6 transition-colors hover:border-foreground focus-visible:outline-offset-4"
          >
            <Byline post={post} />
            <div className="my-4 flex items-start justify-between gap-4">
              <h3 className="text-2xl font-medium leading-tight tracking-tight">
                {text.title}
              </h3>
              <ArrowUpRight
                aria-hidden
                className="mt-1 size-5 shrink-0 transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
              />
            </div>
            <p className="leading-7 text-muted-foreground">{text.summary}</p>
          </Link>
        );
      })}
    </div>
  );
}

export function BlogSection({ posts }: { posts: ArticlePreview[] }) {
  const { translations: t } = useLanguage();
  return (
    <div>
      <p className="caption mb-4">05 / {t.navbar.blog}</p>
      <h2 className="page-title">{t.blog.title}</h2>
      <div>
        {posts.length ? <PostGrid posts={posts} /> : <p>{t.blog.empty}</p>}
        <Link
          href="/blog"
          className="mt-5 inline-flex items-center gap-4 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80"
        >
          {t.blog.open}
          <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}

export function ArticleView({ post }: { post: Article }) {
  const { translations: t, language } = useLanguage();
  const text = post[language];
  return (
    <article className="mx-auto w-full max-w-2xl py-12 md:py-20">
      <Link
        href="/blog"
        className="mb-12 inline-flex items-center gap-2 text-sm hover:underline"
      >
        <ArrowLeft size={16} />
        {t.blog.all}
      </Link>
      <Byline post={post} />
      <h1 className="page-title mt-4">{text.title}</h1>
      <p className="border-b pb-8 text-xl leading-relaxed text-muted-foreground">
        {text.summary}
      </p>
      {text.paragraphs.map((paragraph, index) => (
        <p key={index} className="mt-6 text-lg leading-8">
          {paragraph}
        </p>
      ))}
    </article>
  );
}

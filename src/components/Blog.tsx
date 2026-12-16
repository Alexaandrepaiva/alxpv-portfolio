"use client";

import { readingMinutes } from "~/lib/reading";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Analytics } from "~/lib/analytics";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "~/contexts/LanguageContext";
import type { Article, ArticlePreview } from "~/lib/blog";

function Byline({ post }: { post: ArticlePreview | Article }) {
  const { language, translations: t } = useLanguage();
  const text = post[language];
  const minutes =
    "minutes" in text ? text.minutes : readingMinutes(text.paragraphs);
  const date = new Intl.DateTimeFormat(language, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(post.date));
  return (
    <div className="caption flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="basis-full">{text.topic}</span>
      <time dateTime={post.date}>{date}</time>
      <span aria-hidden>/</span>
      {minutes} {t.blog.minutes}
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
            href={`/${language}/blog/${post.slug}`}
            onClick={() =>
              Analytics.trackWithLabel("ui:blog:open", post.slug, { language })
            }
            className="group border-t py-6 transition-colors hover:border-foreground focus-visible:outline-offset-4"
          >
            {post.cover && (
              <Image
                src={post.cover}
                alt=""
                width={800}
                height={450}
                sizes="(min-width:1024px) 320px, 95vw"
                className="mb-5 aspect-video w-full rounded-lg object-cover"
              />
            )}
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
  const { translations: t, language } = useLanguage();
  return (
    <div>
      <p className="caption mb-4">02 / {t.navbar.blog}</p>
      <h2 className="page-title">{t.blog.title}</h2>
      <div>
        <p className="mb-10 max-w-2xl text-lg leading-7 text-muted-foreground">
          {t.blog.subtitle}
        </p>
        {posts.length ? <PostGrid posts={posts} /> : <p>{t.blog.empty}</p>}
        <Link
          href={`/${language}/blog`}
          onClick={() => Analytics.trackWithLabel("ui:blog:archive", language)}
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
  const [copy, setCopy] = useState<"copy" | "copied" | "manual">("copy");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        Analytics.trackWithLabel("ui:blog:reach_end", post.slug, { language });
        observer.disconnect();
      }
    });
    if (end.current) observer.observe(end.current);
    return () => observer.disconnect();
  }, [post.slug, language]);
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopy("copied");
      Analytics.trackWithLabel("ui:blog:copy", post.slug, { language });
    } catch {
      setCopy("manual");
    }
  }
  return (
    <article className="mx-auto w-full max-w-2xl py-12 md:py-20">
      <Link
        href={`/${language}/blog`}
        onClick={() => Analytics.trackWithLabel("ui:blog:archive", language)}
        className="mb-12 inline-flex items-center gap-2 text-sm hover:underline"
      >
        <ArrowLeft size={16} />
        {t.blog.all}
      </Link>
      <Byline post={post} />
      <h1 className="page-title mt-4">{text.title}</h1>
      {post.cover && (
        <Image
          src={post.cover}
          alt=""
          width={1200}
          height={675}
          className="mb-8 w-full rounded-xl"
        />
      )}
      <p className="border-b pb-8 text-xl leading-relaxed text-muted-foreground">
        {text.summary}
      </p>
      {text.paragraphs.map((paragraph, index) => (
        <p key={index} className="mt-6 text-lg leading-8">
          {paragraph}
        </p>
      ))}
      <div ref={end} className="mt-10 border-t pt-6 text-sm">
        {copy === "manual" ? (
          <label>
            {t.blog.manual}
            <input
              readOnly
              onFocus={(e) => e.target.select()}
              className="w-full bg-transparent py-3"
              value={window.location.href}
            />
          </label>
        ) : (
          <button
            onClick={share}
            aria-live="polite"
            className="py-3 underline underline-offset-4"
          >
            {t.blog[copy]}
          </button>
        )}
      </div>
    </article>
  );
}

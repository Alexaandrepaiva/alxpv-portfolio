"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { useLanguage } from "~/contexts/LanguageContext";
import type { ArticlePreview } from "~/lib/blog";
import { PostGrid } from "./Blog";

const pageSize = 6;
const initial = { q: "", from: "", to: "", page: 1 };
const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

export function BlogArchive({ posts }: { posts: ArticlePreview[] }) {
  const {
    translations: { blog: t },
    language,
  } = useLanguage();
  const [filters, setFilters] = useState(initial);
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(location.search);
      const page = Number(params.get("page"));
      setFilters({
        q: params.get("q") ?? "",
        from: params.get("from") ?? "",
        to: params.get("to") ?? "",
        page: Number.isSafeInteger(page) && page > 0 ? page : 1,
      });
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  function change(patch: Partial<typeof initial>) {
    const next = { ...filters, page: 1, ...patch };
    setFilters(next);
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(next)) {
      if (!value || value === 1) url.searchParams.delete(key);
      else url.searchParams.set(key, String(value));
    }
    window.history.replaceState(null, "", url);
  }
  const { q, from, to } = filters;
  const invalid = from && to && from > to;
  const query = normalize(q);
  const results = posts.filter((post) => {
    const { title, topic, summary } = post[language];
    return (
      (!from || post.date >= from) &&
      (!to || post.date <= to) &&
      normalize([title, topic, summary].join(" ")).includes(query)
    );
  });
  const pages = Math.ceil(results.length / pageSize);
  const page = Math.min(filters.page, pages);
  const input =
    "h-12 min-w-0 w-full rounded-lg border bg-transparent px-3 text-base text-foreground focus-visible:outline-offset-2 dark:[color-scheme:dark]";
  function goTo(target: number) {
    change({ page: target });
    document.getElementById("archive-results")?.focus({ preventScroll: true });
    document.getElementById("archive-results")?.scrollIntoView();
  }
  return (
    <section className="mx-auto w-full max-w-5xl py-12 md:py-20">
      <h1 className="page-title">{t.title}</h1>
      <p className="mb-8 max-w-2xl text-lg text-muted-foreground">
        {t.subtitle}
      </p>
      <div
        role="search"
        className="grid grid-cols-2 items-end gap-3 md:grid-cols-[1fr_10rem_10rem]"
      >
        <label className="relative col-span-2 md:col-span-1">
          <Search
            size={17}
            className="absolute left-4 top-4 text-muted-foreground"
          />
          <input
            aria-label={t.search}
            type="search"
            className={input + " pl-11"}
            placeholder={t.search}
            value={q}
            onChange={(e) => change({ q: e.target.value })}
          />
        </label>
        {(["from", "to"] as const).map((key) => (
          <label key={key} className="min-w-0 text-sm text-muted-foreground">
            {t[key]}
            <input
              type="date"
              className={input + " mt-2 block"}
              value={filters[key]}
              onChange={(e) => change({ [key]: e.target.value })}
            />
          </label>
        ))}
      </div>
      <div
        id="archive-results"
        tabIndex={-1}
        className="flex min-h-24 items-center justify-between gap-2 outline-none"
      >
        <h2 aria-live="polite" className="caption">
          {t.all} / {results.length}
        </h2>
        {(from || to || q) && (
          <button
            className="py-3 text-sm underline underline-offset-4"
            onClick={() => change(initial)}
          >
            {t.clear}
          </button>
        )}
      </div>
      {!results.length ? (
        <p role="status" className="border-t py-10 text-muted-foreground">
          {invalid ? t.invalid : posts.length ? t.noResults : t.empty}
        </p>
      ) : (
        <PostGrid
          posts={results.slice((page - 1) * pageSize, page * pageSize)}
        />
      )}
      {pages > 1 && (
        <nav
          aria-label={t.page}
          className="mt-8 flex items-center justify-between border-t pt-4 text-sm"
        >
          <button
            disabled={page === 1}
            className="flex items-center gap-1 py-3 disabled:opacity-40"
            onClick={() => goTo(page - 1)}
          >
            <ArrowLeft size={15} />
            {t.previous}
          </button>
          <span className="font-mono text-xs">
            {page} {t.of} {pages}
          </span>
          <button
            disabled={page === pages}
            className="flex items-center gap-1 py-3 disabled:opacity-40"
            onClick={() => goTo(page + 1)}
          >
            {t.next}
            <ArrowRight size={15} />
          </button>
        </nav>
      )}
    </section>
  );
}

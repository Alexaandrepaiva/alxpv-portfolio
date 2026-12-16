"use client";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "~/contexts/LanguageContext";
import { Analytics } from "~/lib/analytics";

export function Experience() {
  const { translations } = useLanguage();
  const { current, items, progression } = translations.sections.experience;
  const companies = Array.from(new Set(items.map((entry) => entry.company)));
  return (
    <div>
      <article className="mb-14 grid gap-7 rounded-2xl border bg-muted/40 p-6 md:grid-cols-[1fr_1.5fr] md:p-10">
        <div>
          <div className="caption flex items-center gap-3">
            <span className="size-2 rounded-full bg-current ring-4 ring-[var(--halo)]" />
            {current.period}
          </div>
          <h3 className="my-6 max-w-sm text-balance text-[clamp(1.75rem,8vw,2.25rem)] font-medium leading-none tracking-[-.05em] lg:text-5xl">
            {current.title}
          </h3>
          <p className="text-lg font-medium">{current.company}</p>
          <p className="text-muted-foreground">{current.role}</p>
        </div>
        <div className="space-y-5">
          {current.story.map((p) => (
            <p key={p} className="leading-7">
              {p}
            </p>
          ))}
          <p className="border-t pt-4 font-mono text-xs leading-6 text-muted-foreground">
            {current.domains.join(" · ")}
          </p>
          <a
            href="https://useteller.ai"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              Analytics.trackWithLabel("ui:teller:click", "experience")
            }
            className="inline-flex items-center gap-2 py-2 text-sm font-medium hover:underline"
          >
            {current.link}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </article>
      {companies.map((company) => (
        <article
          key={company}
          className="grid gap-8 border-t py-10 md:grid-cols-[30%_1fr]"
        >
          <div>
            <h3 className="text-3xl font-medium tracking-tight">{company}</h3>
            {company === "TutorMundi" && (
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {progression}
              </p>
            )}
          </div>
          <ol className="space-y-10 border-l pl-6">
            {items
              .filter((entry) => entry.company === company)
              .map((entry) => (
                <li className="relative" key={entry.role}>
                  <span className="absolute -left-[29px] top-1 size-2 rounded-full bg-foreground" />
                  <p className="font-mono text-xs text-muted-foreground">
                    {entry.startDate} — {entry.endDate} · {entry.duration}
                  </p>
                  <h4 className="mb-3 mt-2 text-2xl font-medium tracking-tight">
                    {entry.role}
                  </h4>
                  <p className="leading-7 text-muted-foreground">
                    {entry.summary}
                  </p>
                </li>
              ))}
          </ol>
        </article>
      ))}
    </div>
  );
}

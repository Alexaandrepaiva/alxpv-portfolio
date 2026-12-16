"use client";
import { useLanguage } from "~/contexts/LanguageContext";
export function Education() {
  const { translations } = useLanguage();
  return (
    <div>
      {translations.sections.education.items.map((entry, i) => (
        <article
          key={i}
          className="grid gap-2 border-t py-5 first:py-8 md:grid-cols-[25%_1fr]"
        >
          <div className="font-mono text-xs leading-6 text-[var(--ink)]">
            {entry.startDate} — {entry.endDate}
            <p className="text-muted-foreground">{entry.duration}</p>
          </div>
          <div>
            <h3
              className={
                i === 0
                  ? "text-2xl font-medium tracking-tight lg:text-3xl"
                  : "text-lg font-medium tracking-tight"
              }
            >
              {entry.degree}
            </h3>
            <p className="mt-1 font-medium text-[var(--ink)]">
              {entry.institution}
            </p>
            <p className="mt-2 leading-7 text-muted-foreground">
              {entry.summary}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

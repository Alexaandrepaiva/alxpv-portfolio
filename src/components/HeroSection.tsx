"use client";

import { ArrowDown, Download } from "lucide-react";
import { useLanguage } from "~/contexts/LanguageContext";
import { Analytics } from "~/lib/analytics";
import { Sculpture } from "./Sculpture";

export function HeroSection() {
  const { translations: t, language } = useLanguage();
  return (
    <section
      id="home"
      tabIndex={-1}
      className="grid min-h-[calc(100svh-var(--header-height))] items-center gap-8 py-10 md:grid-cols-[1.05fr_1fr] md:gap-2 md:py-16"
    >
      <div>
        <p className="caption flex items-center gap-3">
          <span className="size-2 rounded-full bg-current ring-4 ring-[var(--halo)]" />
          {t.hero.description}
        </p>
        <h1 className="my-6 text-[clamp(3.5rem,16vw,6rem)] font-medium leading-[.92] tracking-[-.075em] md:text-[clamp(4rem,8.2vw,7rem)]">
          {t.hero.title.split(" ")[0]}
          <br />
          {t.hero.title.split(" ")[1]}
          <span className="text-[var(--ink)]">.</span>
        </h1>
        <p className="max-w-[26rem] text-base leading-relaxed text-muted-foreground lg:text-xl lg:leading-relaxed">
          {t.hero.intro}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a
            href="#projects"
            onClick={() =>
              Analytics.trackWithLabel("ui:hero:click", "projects")
            }
            className="flex items-center gap-4 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80"
          >
            {t.hero.viewProjects}
            <ArrowDown size={17} />
          </a>
          <a
            href={`/cv-${language}.pdf`}
            download={`Alexandre-Paiva-CV-${language.toUpperCase()}.pdf`}
            onClick={() => Analytics.track("cv button clicked")}
            className="flex items-center gap-2 py-3 text-sm font-medium hover:underline"
          >
            {t.hero.downloadCV}
            <Download size={16} />
          </a>
        </div>
      </div>
      <Sculpture />
    </section>
  );
}

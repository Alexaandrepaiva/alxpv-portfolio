"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "~/contexts/LanguageContext";
import { Analytics } from "~/lib/analytics";
import { Sculpture } from "./Sculpture";

export function HeroSection() {
  const { translations: t } = useLanguage();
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
        <p className="text-balance text-xl font-medium tracking-tight lg:text-2xl">
          {t.hero.intro}
        </p>
        <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">
          {t.hero.detail}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a
            href="#blog"
            onClick={() => Analytics.trackWithLabel("ui:hero:click", "blog")}
            className="flex items-center gap-4 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80"
          >
            {t.hero.read}
            <ArrowDown size={17} />
          </a>
          <a
            href="https://useteller.ai"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => Analytics.trackWithLabel("ui:teller:click", "hero")}
            className="flex items-center gap-2 py-3 text-sm font-medium hover:underline"
          >
            {t.hero.building}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <Sculpture />
    </section>
  );
}

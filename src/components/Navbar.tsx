"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { useLanguage } from "~/contexts/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "./ThemeToggle";
import { Analytics } from "~/lib/analytics";

export function Navbar() {
  const { translations: t, language } = useLanguage();
  const path = usePathname();
  const base = "/" + language;
  const home = path === base;
  const NavLink = home ? "a" : Link;
  const header = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");
  useEffect(() => {
    const bar = header.current;
    if (!bar) return;
    const chapters = Array.from(
      document.querySelectorAll<HTMLElement>("main > .chapter"),
    );
    const root = document.documentElement;
    let frame = 0;
    let edge = bar.offsetHeight;
    function update() {
      frame = 0;

      const height = Math.max(1, window.innerHeight - edge);
      const atEnd =
        window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      const positions = chapters.map(
        (section) => section.getBoundingClientRect().top - edge,
      );
      let current = home ? "" : "blog";
      chapters.forEach((section, index) => {
        const top = positions[index]!;
        if (atEnd || top <= height * 0.24) current = section.id;
        const progress = atEnd
          ? 1
          : Math.max(0, Math.min(1, (1 - top / height) / 0.68));
        const value = progress.toFixed(3);
        if (section.style.getPropertyValue("--arrival") !== value)
          section.style.setProperty("--arrival", value);
      });
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(() => {
      edge = bar.offsetHeight;
      root.style.setProperty("--header-height", edge + "px");
      schedule();
    });
    observer.observe(bar);
    observer.observe(document.body);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.style.removeProperty("--header-height");
    };
  }, [home]);
  return (
    <header
      ref={header}
      className="sticky top-0 z-50 flex flex-wrap items-center justify-between border-b bg-background/95 py-3 backdrop-blur md:py-5"
    >
      <NavLink
        href={base + "#home"}
        aria-label={t.navbar.home}
        onClick={() => Analytics.track("logo clicked")}
        className="flex min-h-11 items-center"
      >
        <Image
          src="/alxpv-black.png"
          alt="ALXPV Logo"
          width={80}
          height={30}
          className="h-auto dark:hidden"
          priority
        />
        <Image
          src="/alxpv-white.png"
          alt="ALXPV Logo"
          width={80}
          height={30}
          className="hidden h-auto dark:block"
          priority
        />
      </NavLink>
      <nav className="order-last mt-2 flex w-full justify-between lg:order-none lg:mt-0 lg:w-auto lg:gap-4 xl:gap-8">
        {(
          ["about", "blog", "experience", "projects", "education"] as const
        ).map((key) => (
          <NavLink
            key={key}
            href={!home && key === "blog" ? base + "/blog" : base + "#" + key}
            aria-current={active === key ? "location" : undefined}
            onClick={() =>
              Analytics.trackWithLabel(key + " button clicked", "navbar")
            }
            className="relative flex min-h-11 flex-1 items-center justify-center text-balance text-center text-[clamp(.625rem,2.9vw,.75rem)] font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current]:text-[var(--ink)] sm:text-sm lg:flex-none"
          >
            <span>
              {t.navbar[key].split(" ").slice(0, -1).join(" ")}{" "}
              <span className="block sm:inline">
                {t.navbar[key].split(" ").at(-1)}
              </span>
            </span>
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <LanguageSelector />
      </div>
    </header>
  );
}

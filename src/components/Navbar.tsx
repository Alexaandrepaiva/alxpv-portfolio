"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "~/contexts/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "./ThemeToggle";
import { Analytics } from "~/lib/analytics";

export function Navbar() {
  const { translations: t } = useLanguage();
  const path = usePathname();
  return (
    <header className="flex flex-wrap items-center justify-between border-b py-3 md:py-5">
      <Link
        href="/"
        aria-label={t.navbar.home}
        onClick={() => Analytics.track("logo clicked")}
        className="flex items-center gap-2 text-xl font-semibold tracking-[-.06em]"
      >
        <svg
          aria-hidden
          width="30"
          height="30"
          viewBox="0 0 30 30"
          fill="currentColor"
        >
          <path d="M0 26 12 4h5L5 26zm9 0L20 6l10 20h-6l-4-9-5 9z" />
        </svg>
        alxpv
      </Link>
      <nav className="order-last mt-2 flex w-full justify-between md:order-none md:mt-0 md:w-auto md:gap-6 lg:gap-10">
        {(["about", "experience", "education", "projects"] as const).map(
          (key) => (
            <Link
              key={key}
              href={"/" + key}
              aria-current={path === "/" + key ? "page" : undefined}
              onClick={() =>
                Analytics.trackWithLabel(key + " button clicked", "navbar")
              }
              className="py-3 text-[clamp(.73rem,3.35vw,.9rem)] font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current]:text-[var(--ink)] aria-[current]:underline aria-[current]:underline-offset-8"
            >
              {t.navbar[key]}
            </Link>
          ),
        )}
      </nav>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <LanguageSelector />
      </div>
    </header>
  );
}

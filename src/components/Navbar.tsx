"use client";
import Image from "next/image";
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
      </Link>
      <nav className="order-last mt-2 flex w-full justify-between lg:order-none lg:mt-0 lg:w-auto lg:gap-6 xl:gap-10">
        {(["about", "experience", "education", "projects"] as const).map(
          (key) => (
            <Link
              key={key}
              href={"/" + key}
              aria-current={path === "/" + key ? "page" : undefined}
              onClick={() =>
                Analytics.trackWithLabel(key + " button clicked", "navbar")
              }
              className="relative flex min-h-11 flex-1 items-center justify-center text-balance text-center text-xs font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current]:text-[var(--ink)] sm:text-sm lg:flex-none"
            >
              <span>
                {t.navbar[key].split(" ").slice(0, -1).join(" ")}{" "}
                <span className="block sm:inline">
                  {t.navbar[key].split(" ").at(-1)}
                </span>
              </span>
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

"use client";
import { ArrowUpRight } from "lucide-react";
import { Analytics } from "~/lib/analytics";
const links = [
  ["LinkedIn", "https://www.linkedin.com/in/paiva240/", "linkedin"],
  ["GitHub", "https://github.com/Alexaandrepaiva", "github"],
  ["X", "https://x.com/Alexaandrepaiva", "twitter"],
] as const;
export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-5 border-t py-4 text-sm text-muted-foreground">
      <span className="font-mono text-xs">
        © {new Date().getFullYear()} Alexandre Paiva
      </span>
      <div className="flex gap-5">
        {links.map(([name, url, id]) => (
          <a
            key={id}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              Analytics.trackWithLabel("footer button clicked", id)
            }
            className="group flex items-center gap-1 py-3 transition-colors hover:text-foreground"
          >
            {name}
            <ArrowUpRight
              size={14}
              className="transition-transform motion-safe:group-hover:-translate-y-0.5"
            />
          </a>
        ))}
      </div>
    </footer>
  );
}

"use client";

import { Projects } from "~/components/Projects";
import { useLanguage } from "~/contexts/LanguageContext";

export function ProjectsSection() {
  const { translations } = useLanguage();

  return (
    <div className="w-full">
      <p className="caption mb-4">04 / {translations.navbar.projects}</p>
      <h1 className="page-title">{translations.sections.projects.title}</h1>
      <Projects />
    </div>
  );
}

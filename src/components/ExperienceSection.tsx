"use client";

import { Experience } from "~/components/Experience";
import { useLanguage } from "~/contexts/LanguageContext";

export function ExperienceSection() {
  const { translations } = useLanguage();

  return (
    <div className="w-full">
      <p className="caption mb-4">02 / {translations.navbar.experience}</p>
      <h1 className="page-title">{translations.sections.experience.title}</h1>
      <Experience />
    </div>
  );
}

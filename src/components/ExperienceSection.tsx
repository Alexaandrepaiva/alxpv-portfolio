"use client";

import { Experience } from "~/components/Experience";
import { useLanguage } from "~/contexts/LanguageContext";

export function ExperienceSection() {
  const { translations } = useLanguage();

  return (
    <div className="w-full">
      <p className="caption mb-4">03 / {translations.navbar.experience}</p>
      <h2 className="page-title">{translations.sections.experience.title}</h2>
      <Experience />
    </div>
  );
}

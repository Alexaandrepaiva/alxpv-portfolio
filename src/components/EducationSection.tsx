"use client";

import { Education } from "~/components/Education";
import { useLanguage } from "~/contexts/LanguageContext";

export function EducationSection() {
  const { translations } = useLanguage();

  return (
    <div className="w-full">
      <p className="caption mb-4">03 / {translations.navbar.education}</p>
      <h2 className="page-title">{translations.sections.education.title}</h2>
      <Education />
    </div>
  );
}

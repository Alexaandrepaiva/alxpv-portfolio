import { useLanguage } from "~/contexts/LanguageContext";

export function ExperienceStats() {
  const { translations } = useLanguage();

  return (
    <div className="flex flex-row items-center gap-4 md:items-start md:justify-start md:gap-6">
      <div className="flex flex-row items-center gap-2 md:gap-3">
        <span className="text-3xl font-bold text-[var(--ink)] text-primary md:text-4xl">
          +5
        </span>
        <span className="text-center text-xs font-medium uppercase md:text-left">
          {translations.stats.yearsOfExperience}
        </span>
      </div>
      <div className="flex flex-row items-center gap-2 md:gap-3">
        <span className="text-3xl font-bold text-[var(--ink)] text-primary md:text-4xl">
          +20
        </span>
        <span className="text-center text-xs font-medium uppercase md:text-left">
          {translations.stats.projectsCompleted}
        </span>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { Button } from "~/components/ui/button";
import { useLanguage } from "~/contexts/LanguageContext";
import { Analytics } from "~/lib/analytics";
import { projects } from "~/lib/projects";

export function Projects() {
  const { translations, language } = useLanguage();
  const projectTexts = translations.sections.projects.items;

  return (
    <div className="w-full">
      {projects.map((project, index) => {
        const text = projectTexts[index];

        if (!text) return null;

        return (
          <section
            key={`${project.githubUrl ?? project.liveUrl ?? index}`}
            className="grid gap-4 border-t py-8 md:grid-cols-[12%_1fr] md:gap-10"
          >
            <span className="caption">
              P / {String(index + 1).padStart(2, "0")}
            </span>
            <div className="space-y-5">
              <div className="space-y-2">
                <h3 className="text-3xl font-medium leading-tight tracking-tight text-foreground">
                  {text.name}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {text.description}
                </p>
                {project.techStack.length > 0 ? (
                  <p className="font-mono text-xs leading-6 text-[var(--ink)]">
                    {project.techStack.join(" · ")}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <Button className="rounded-full" asChild>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        Analytics.trackWithLabel(
                          "ui:projects:view_app",
                          text.name,
                        )
                      }
                    >
                      {translations.sections.projects.actions.viewApp}
                    </a>
                  </Button>
                ) : null}

                {project.caseStudySlug && (
                  <Button className="rounded-full" asChild>
                    <Link
                      href={`/${language}/blog/${project.caseStudySlug}`}
                      onClick={() =>
                        Analytics.trackWithLabel(
                          "ui:projects:case_study",
                          text.name,
                        )
                      }
                    >
                      {translations.sections.projects.actions.readStudy}
                    </Link>
                  </Button>
                )}
                {project.githubUrl ? (
                  <Button className="rounded-full" variant="outline" asChild>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        Analytics.trackWithLabel(
                          "ui:projects:view_code",
                          text.name,
                        )
                      }
                    >
                      {project.isPublic === false ? (
                        <>
                          <LockKeyhole aria-hidden size={14} />
                          {translations.sections.projects.actions.restricted}
                        </>
                      ) : (
                        translations.sections.projects.actions.viewCode
                      )}
                    </a>
                  </Button>
                ) : null}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

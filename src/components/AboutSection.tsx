"use client";

import Image from "next/image";
import { useLanguage } from "~/contexts/LanguageContext";
import { ExperienceStats } from "~/components/ExperienceStats";

export function AboutSection() {
  const { translations } = useLanguage();

  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-5xl">
        <p className="caption mb-4">01 / {translations.navbar.about}</p>
        <h1 className="page-title">{translations.about.title}</h1>
        {/* Content Layout */}
        <div className="flex flex-col items-center gap-8 md:flex-row md:gap-16">
          {/* Picture */}
          <div className="flex-shrink-0">
            <div className="relative h-[280px] w-[280px] overflow-hidden rounded-xl bg-gradient-to-b from-primary/50 to-primary grayscale md:h-[34vw] md:max-h-[420px] md:w-[28vw] md:max-w-[340px]">
              <Image
                src="https://xudeeen93p.ufs.sh/f/2Dz3NNXn6l0slhqsVwismona3bLFcUqM76ZeEQOCSI12hvYd"
                alt={translations.hero.title}
                sizes="(min-width:768px) 340px,280px"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>

          {/* Experience Stats - Mobile Only */}
          <div className="flex justify-center md:hidden">
            <ExperienceStats />
          </div>

          {/* Text */}
          <div className="flex flex-col gap-6 text-left md:justify-center">
            {translations.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="leading-relaxed text-muted-foreground lg:text-lg"
              >
                {paragraph}
              </p>
            ))}

            {/* Experience Stats - Desktop Only */}
            <div className="mt-4 hidden justify-start md:flex">
              <ExperienceStats />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { BlogSection } from "~/components/Blog";
import { listArticles } from "~/lib/blog";
import { HeroSection } from "~/components/HeroSection";
import { AboutSection } from "~/components/AboutSection";
import { ExperienceSection } from "~/components/ExperienceSection";
import { EducationSection } from "~/components/EducationSection";
import { ProjectsSection } from "~/components/ProjectsSection";

function Horizon() {
  return (
    <svg
      aria-hidden="true"
      className="horizon"
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
    >
      <g>
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            vectorEffect="non-scaling-stroke"
            d={`M0 50 C180 50 215 ${-38 + i * 12} 420 50 S700 ${142 - i * 13} 820 50 Q910 ${30 + i * 3} 1000 50`}
          />
        ))}
      </g>
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <section id="about" tabIndex={-1} className="chapter">
        <Horizon />
        <AboutSection />
      </section>
      <section id="experience" tabIndex={-1} className="chapter">
        <Horizon />
        <ExperienceSection />
      </section>
      <section id="education" tabIndex={-1} className="chapter">
        <Horizon />
        <EducationSection />
      </section>
      <section id="projects" tabIndex={-1} className="chapter">
        <Horizon />
        <ProjectsSection />
      </section>
      <section id="blog" tabIndex={-1} className="chapter">
        <Horizon />
        <BlogSection posts={listArticles(3)} />
      </section>
    </>
  );
}

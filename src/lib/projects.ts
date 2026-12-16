export type ProjectLink = {
  label: "app" | "code";
  href: string;
};

export type Project = {
  imageSrc: string;
  caseStudySlug?: string;
  githubUrl?: string;
  liveUrl?: string;
  isPublic?: boolean;
  techStack: readonly string[];
};

export const projects: readonly Project[] = [
  {
    imageSrc: "/projects/simulador-de-tiro.png",
    githubUrl: "https://github.com/Alexaandrepaiva/simulador-ipt",
    isPublic: false,
    techStack: ["Python", "Pygame", "OpenCV", "NumPy", "PyInstaller"],
  },
  {
    imageSrc: "/projects/obraplan.png",
    githubUrl: "https://github.com/Alexaandrepaiva/obraplan",
    liveUrl: "https://obraplan.vercel.app/",
    isPublic: false,
    techStack: ["Nuxt 3", "Vue", "Tailwind CSS", "MongoDB", "Pinia"],
  },
  {
    imageSrc: "/projects/chinese-kart.png",
    githubUrl: "https://github.com/Alexaandrepaiva/Chinese-kart",
    isPublic: true,
    techStack: ["Python", "Panda3D", "NumPy"],
  },
  {
    imageSrc: "/projects/mechanical-engineer-portfolio.svg",
    githubUrl: "https://github.com/Alexaandrepaiva/camila-portifolio",
    liveUrl: "https://camilacardipifano.vercel.app/",
    isPublic: true,
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "Postgres",
    ],
  },
  {
    imageSrc: "/projects/campo-basico-rpg.svg",
    githubUrl: "https://github.com/Alexaandrepaiva/Campo-Basico-RPG",
    isPublic: true,
    techStack: [],
  },
  {
    imageSrc: "/projects/stock-price-tracker.svg",
    githubUrl: "https://github.com/Alexaandrepaiva/Stock-price-tracker",
    isPublic: true,
    techStack: ["Python", "Django", "Celery", "Redis", "SQLite"],
  },
  {
    imageSrc: "/projects/tutormundi-challenge.svg",
    githubUrl: "https://github.com/Alexaandrepaiva/TutorMundi",
    liveUrl: "https://alexaandrepaiva.github.io/TutorMundi/",
    isPublic: true,
    techStack: [],
  },
];

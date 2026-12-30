export type Project = {
  slug: string;
  title: string;
  description: string;
  tagline: string;
  github?: string;
};

export const projects: Project[] = [
  {
    slug: "tappt",
    title: "TAPPT",
    description: "...",
    tagline:
      "Real-time accessible quiz platform for visually impaired students",
    github: "https://github.com/E-Warren/Tappt_Group8",
  },
  {
    slug: "loopedIn",
    title: "LOOPEDIN",
    description: "...",
    tagline: "Mobile app for crafters!",
    github: "https://github.com/Eat-Sleep-Full-Stack-Repeat/LoopedIn",
  },
];

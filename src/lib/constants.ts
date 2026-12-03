export const PERSONAL = {
  name: "Muhammad Waqas",
  role: "Full Stack Developer",
  location: "Islamabad, Pakistan",
  email: "muhammadwaqas2601@gmail.com",
  portfolio: "muhammadwaqas.site",
  github: "https://github.com/muhammadwaqas",
  linkedin: "https://linkedin.com/in/muhammadwaqas",
  experience: "1+ year",
  currentRole: "Frontend Developer at EPAS Technologies",
} as const;

export const TECH_STACK = {
  frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Redux",
    "Tailwind CSS",
    "SCSS",
  ],
  backend: ["PHP", "Laravel", "Node.js", "Express"],
  database: ["MongoDB", "MySQL", "SQL"],
  tools: ["Git", "GitHub", "Linux", "Figma", "Vercel", "Docker", "Supabase"],
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

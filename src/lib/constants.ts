import type { IconType } from "react-icons";
import { LuArrowLeftRight, LuAudioLines, LuBriefcase, LuCpu, LuKeyboard, LuRefreshCw, LuSheet, LuWebhook } from "react-icons/lu";
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiRedux,
  SiSass,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

export const PERSONAL = {
  name: "Muhammad Waqas",
  role: "Full Stack Developer",
  location: "Islamabad, Pakistan",
  email: "muhammadwaqas2601@gmail.com",
  portfolio: "muhammadwaqas.site",
  github: "https://github.com/waqas2601",
  linkedin: "https://www.linkedin.com/in/muhammadwaqas-dev/",
  experience: "1+ year",
} as const;

export type Skill = {
  name: string;
  /* color is the brand color shown on hover. Brands whose mark is black use
     white, because the skills band is dark. */
  icons: readonly { Icon: IconType; color: string }[];
  usedIn?: readonly string[];
};

export const CORE_SKILLS: readonly Skill[] = [
  {
    name: "React",
    icons: [{ Icon: SiReact, color: "#61dafb" }],
    usedIn: ["Cricket Net Booking", "Electric Store"],
  },
  {
    name: "Next.js",
    icons: [{ Icon: SiNextdotjs, color: "#ffffff" }],
    usedIn: ["Blue Moon Associates", "Snooker Club", "Live Transcription"],
  },
  {
    name: "TypeScript",
    icons: [{ Icon: SiTypescript, color: "#3178c6" }],
    usedIn: ["Blue Moon Associates"],
  },
  {
    name: "Node.js",
    icons: [{ Icon: SiNodedotjs, color: "#5fa04e" }],
    usedIn: ["Cricket Net Booking", "Live Transcription"],
  },
  {
    name: "Laravel",
    icons: [{ Icon: SiLaravel, color: "#ff2d20" }],
    usedIn: ["Food Delivery Platform"],
  },
];

export const SKILL_GROUPS: readonly { name: string; skills: readonly Skill[] }[] = [
  {
    name: "Frontend",
    skills: [
      {
        name: "JavaScript",
        icons: [{ Icon: SiJavascript, color: "#f7df1e" }],
      },
      {
        name: "Tailwind CSS",
        icons: [{ Icon: SiTailwindcss, color: "#06b6d4" }],
      },
      {
        name: "Redux",
        icons: [{ Icon: SiRedux, color: "#764abc" }],
      },
      {
        name: "Framer Motion",
        icons: [{ Icon: SiFramer, color: "#0055ff" }],
      },
      {
        name: "HTML and CSS",
        icons: [{ Icon: SiHtml5, color: "#e34f26" }, { Icon: SiCss, color: "#663399" }],
      },
      {
        name: "SCSS",
        icons: [{ Icon: SiSass, color: "#cc6699" }],
      },
    ],
  },
  {
    name: "Backend",
    skills: [
      {
        name: "Express",
        icons: [{ Icon: SiExpress, color: "#ffffff" }],
        usedIn: ["Cricket Net Booking", "Electric Store"],
      },
      {
        name: "PHP",
        icons: [{ Icon: SiPhp, color: "#777bb4" }],
      },
      {
        name: "REST APIs",
        icons: [{ Icon: LuWebhook, color: "#f2ece2" }],
      },
      {
        name: "WebSockets",
        icons: [{ Icon: LuArrowLeftRight, color: "#f2ece2" }],
        usedIn: ["Live Transcription"],
      },
    ],
  },
  {
    name: "Database",
    skills: [
      {
        name: "MongoDB",
        icons: [{ Icon: SiMongodb, color: "#47a248" }],
        usedIn: ["Snooker Club", "Electric Store"],
      },
      {
        name: "MySQL",
        icons: [{ Icon: SiMysql, color: "#4479a1" }],
        usedIn: ["Food Delivery Platform"],
      },
      {
        name: "PostgreSQL",
        icons: [{ Icon: SiPostgresql, color: "#4169e1" }],
      },
      {
        name: "Supabase",
        icons: [{ Icon: SiSupabase, color: "#3fcf8e" }],
        usedIn: ["Blue Moon Associates"],
      },
    ],
  },
  {
    name: "AI and APIs",
    skills: [
      {
        name: "Groq API",
        icons: [{ Icon: LuCpu, color: "#f2ece2" }],
        usedIn: ["Blue Moon Associates"],
      },
      {
        name: "OpenAI Whisper API",
        icons: [{ Icon: LuAudioLines, color: "#f2ece2" }],
        usedIn: ["Live Transcription"],
      },
    ],
  },
  {
    name: "Tools",
    skills: [
      {
        name: "Git",
        icons: [{ Icon: SiGit, color: "#f05032" }],
      },
      {
        name: "GitHub",
        icons: [{ Icon: SiGithub, color: "#ffffff" }],
      },
      {
        name: "Docker",
        icons: [{ Icon: SiDocker, color: "#2496ed" }],
        usedIn: ["Blue Moon Associates"],
      },
      {
        name: "Linux",
        icons: [{ Icon: SiLinux, color: "#fcc624" }],
      },
      {
        name: "Figma",
        icons: [{ Icon: SiFigma, color: "#f24e1e" }],
      },
      {
        name: "Vercel",
        icons: [{ Icon: SiVercel, color: "#ffffff" }],
        usedIn: ["Blue Moon Associates"],
      },
      {
        name: "CI/CD",
        icons: [{ Icon: LuRefreshCw, color: "#f2ece2" }],
      },
    ],
  },
  {
    name: "Data and Office",
    skills: [
      {
        name: "Microsoft Excel",
        icons: [{ Icon: LuSheet, color: "#f2ece2" }],
      },
      {
        name: "MS Office",
        icons: [{ Icon: LuBriefcase, color: "#f2ece2" }],
      },
      {
        name: "Data entry",
        icons: [{ Icon: LuKeyboard, color: "#f2ece2" }],
      },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  tech: readonly string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  /* real screenshots, e.g. "/projects/blue-moon/1.jpg" (16:10 looks best).
     While this is empty, placeholder screens are drawn in code. */
  images: readonly string[];
};

/* Cards shown before "Show more" (the featured one included), and how many
   each click adds. */
export const PROJECTS_VISIBLE = 6;
export const PROJECTS_STEP = 4;

/* To add a project, add an object here. Order sets the numbering; the one
   marked featured is shown first and large. */
export const PROJECTS: readonly Project[] = [
  {
    slug: "blue-moon",
    title: "Blue Moon Associates",
    description:
      "A real estate platform with property listings, search and an AI assistant built on Groq.",
    tech: ["Next.js 14", "TypeScript", "Supabase", "Groq AI"],
    liveUrl: "https://bluemoonassociates.com.pk",
    featured: true,
    images: [],
  },
  {
    slug: "cricket-net",
    title: "Cricket Net Booking",
    description:
      "Players book net slots online, see availability live and pay in the app. Owners run everything from an admin dashboard.",
    tech: ["React", "Node.js"],
    images: [],
  },
  {
    slug: "snooker-club",
    title: "Snooker Club Management",
    description:
      "Tracks tables and sessions for a snooker club so the owner always knows what is running.",
    tech: ["Next.js", "MongoDB"],
    images: [],
  },
  {
    slug: "electric-store",
    title: "Electric Store Management",
    description: "Inventory, invoices and a dashboard for running an electric store day to day.",
    tech: ["React", "Express", "MongoDB"],
    images: [],
  },
  {
    slug: "food-delivery",
    title: "Food Delivery Platform",
    description:
      "One system for restaurants, customers and riders, each with their own role and view.",
    tech: ["Laravel", "MySQL"],
    images: [],
  },
  {
    slug: "transcription",
    title: "Live Transcription App",
    description:
      "Speech to text in real time. Audio streams over WebSockets and is transcribed with OpenAI Whisper.",
    tech: ["Next.js", "OpenAI Whisper", "WebSockets"],
    images: [],
  },
];

export type Experience = {
  role: string;
  /* "2025 to Present": the part before " to " is shown large */
  period: string;
  place: string;
  intro: string;
  /* `link` turns that exact piece of the text into a link */
  highlights: readonly { text: string; link?: { label: string; href: string } }[];
};

/* Newest first. */
export const EXPERIENCE: readonly Experience[] = [
  {
    role: "Freelance Full Stack Developer",
    period: "2025 to Present",
    place: "Islamabad, Pakistan",
    intro: "Most of my clients come by referral, so every project has to earn the next one.",
    highlights: [
      {
        text: "Built a real estate platform from scratch. It's live at bluemoonassociates.com.pk.",
        link: { label: "bluemoonassociates.com.pk", href: "https://bluemoonassociates.com.pk" },
      },
      { text: "Made management systems for a cricket net, a snooker club and an electric store." },
      { text: "Also built a multi-role food delivery platform and a real-time transcription app." },
    ],
  },
];

/* Direct ways to reach me, used by the contact section and the footer. */
export const CONTACT_LINKS = [
  { label: "Email", value: PERSONAL.email, href: `mailto:${PERSONAL.email}`, external: false },
  { label: "GitHub", value: "github.com/waqas2601", href: PERSONAL.github, external: true },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/muhammadwaqas-dev",
    href: PERSONAL.linkedin,
    external: true,
  },
] as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

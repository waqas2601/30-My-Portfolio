"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { LuArrowUpRight, LuExpand, LuGithub, LuLock } from "react-icons/lu";
import type { Project } from "@/lib/constants";
import ProjectScreen, { screenCount } from "@/components/projects/ProjectScreen";
import { useCarousel } from "@/components/projects/useCarousel";

const SLIDE = "transform 0.4s cubic-bezier(0.65, 0, 0.35, 1)";

type Props = {
  project: Project;
  number: number;
  featured?: boolean;
  revealDelay?: number;
  suspended: boolean;
  onOpen: (index: number, opener: HTMLElement) => void;
};

const mono = { fontFamily: "var(--font-mono)" };

export default function ProjectEntry({
  project,
  number,
  featured = false,
  revealDelay = 0,
  suspended,
  onOpen,
}: Props) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const inView = useInView(mediaRef, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const count = screenCount(project);
  const { index, running, duration, goTo } = useCarousel(
    count,
    ((number - 1) * 550) % 3500,
    suspended || hovered || focused || !inView || Boolean(reduceMotion)
  );

  // remember the outgoing screen so only it slides out; the rest wait off to the right
  const [slide, setSlide] = useState({ current: index, previous: -1 });
  if (slide.current !== index) setSlide({ current: index, previous: slide.current });

  const sizes = featured ? "(max-width: 1024px) 100vw, 740px" : "(max-width: 768px) 100vw, 540px";

  const media = (
    <div ref={mediaRef} className="relative">
      {featured && (
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl sm:translate-x-3.5 sm:translate-y-3.5"
          style={{ border: "1px solid var(--accent-orange)" }}
        />
      )}
      <div className="project-mount relative rounded-2xl p-2 sm:p-3">
        <button
          type="button"
          onClick={(e) => onOpen(index, e.currentTarget)}
          aria-label={`Open screenshots of ${project.title}`}
          className="project-shot relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-lg"
          style={{ backgroundColor: "var(--bg-secondary)" }}
        >
          {Array.from({ length: count }, (_, i) => {
            const active = i === index;
            const leaving = i === slide.previous;
            return (
              /* a push, not a crossfade: two screens are never on top of each other */
              <span
                key={i}
                data-slide
                aria-hidden={!active}
                className="absolute inset-0 block"
                style={{
                  transform: `translateX(${active ? 0 : leaving ? -100 : 100}%)`,
                  transition: (active || leaving) && !reduceMotion ? SLIDE : "none",
                  visibility: active || leaving ? "visible" : "hidden",
                }}
              >
                <ProjectScreen project={project} index={i} sizes={sizes} />
              </span>
            );
          })}
          <span
            className="project-view absolute bottom-3 right-3 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs"
            style={{ ...mono, backgroundColor: "var(--accent-orange)", color: "var(--on-accent)" }}
          >
            <LuExpand aria-hidden="true" /> View
          </span>
        </button>

        <div className="flex items-center justify-between gap-3 px-1 pt-1">
          <div className="flex items-center">
            {Array.from({ length: count }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show screen ${i + 1} of ${project.title}`}
                aria-current={i === index}
                className="flex h-7 cursor-pointer items-center px-1"
              >
                <span
                  className="block h-1.5 overflow-hidden rounded-full transition-all duration-300"
                  style={{ width: i === index ? 28 : 6, backgroundColor: "var(--border)" }}
                >
                  {i === index && (
                    <span
                      key={`${index}-${running}`}
                      className={`block h-full w-full ${running ? "dot-fill" : ""}`}
                      style={{ backgroundColor: "var(--accent-orange)", animationDuration: `${duration}ms` }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <span className="text-[11px]" style={{ ...mono, color: "var(--text-muted)" }}>
            {count} {count === 1 ? "screen" : "screens"}
          </span>
        </div>
      </div>
    </div>
  );

  const text = (
    <div className="flex flex-col items-start">
      <div className="mb-3 flex items-center gap-3">
        <span
          aria-hidden="true"
          className={featured ? "text-5xl lg:text-7xl" : "text-4xl"}
          style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "var(--accent-orange)", lineHeight: 1 }}
        >
          {String(number).padStart(2, "0")}
        </span>
        {featured && (
          <span className="text-[11px] uppercase tracking-widest" style={{ ...mono, color: "var(--text-muted)" }}>
            Featured
          </span>
        )}
      </div>
      <h3
        className={`mb-3 ${featured ? "text-3xl lg:text-4xl" : "text-xl sm:text-2xl"}`}
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          lineHeight: 1.2,
          letterSpacing: "-0.01em",
          color: "var(--text-primary)",
        }}
      >
        {project.title}
      </h3>
      <p
        className="mb-4 max-w-md text-base leading-7"
        style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)" }}
      >
        {project.description}
      </p>
      <ul className="mb-5 flex list-none flex-wrap gap-x-2 gap-y-1 text-xs" style={{ ...mono, color: "var(--text-primary)" }}>
        {project.tech.map((tech, i) => (
          <li key={tech} className="flex gap-2">
            {tech}
            {i < project.tech.length - 1 && (
              <span aria-hidden="true" style={{ color: "var(--accent-orange)" }}>/</span>
            )}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-4">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Live site of ${project.title} (opens in a new tab)`}
            className="btn-accent inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm"
            style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
          >
            Live <LuArrowUpRight aria-hidden="true" />
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Code for ${project.title} (opens in a new tab)`}
            className="inline-flex items-center gap-2 text-sm underline underline-offset-4"
            style={{ ...mono, color: "var(--text-primary)" }}
          >
            <LuGithub aria-hidden="true" /> Code
          </a>
        )}
        {!project.liveUrl && !project.githubUrl && (
          <span className="inline-flex items-center gap-2 text-xs" style={{ ...mono, color: "var(--text-muted)" }}>
            <LuLock aria-hidden="true" /> Private project
          </span>
        )}
      </div>
    </div>
  );

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: revealDelay, ease: "easeOut" }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused((e.target as HTMLElement).matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
      className={`project-entry grid min-w-0 grid-cols-1 content-start ${
        featured ? "gap-8 lg:grid-cols-12 lg:items-end lg:gap-12" : "gap-6"
      }`}
    >
      <div className={featured ? "lg:col-span-8" : ""}>{media}</div>
      <div className={featured ? "lg:col-span-4" : ""}>{text}</div>
    </motion.article>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROJECTS, PROJECTS_STEP, PROJECTS_VISIBLE, type Project } from "@/lib/constants";
import ProjectEntry from "@/components/projects/ProjectEntry";
import Lightbox from "@/components/projects/Lightbox";
import "@/components/projects/projects.css";

type Open = { project: Project; start: number; opener: HTMLElement };

export default function Projects() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState<Open | null>(null);
  const close = useCallback(() => setOpen(null), []);

  // featured goes first; everything else keeps the data order
  const featured = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const ordered = [featured, ...PROJECTS.filter((p) => p !== featured)];
  const total = ordered.length;

  const [visible, setVisible] = useState(PROJECTS_VISIBLE);
  const shown = ordered.slice(1, visible);
  const left = Math.max(total - visible, 0);

  const listRef = useRef<HTMLUListElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pending = useRef<{ focus: number } | "collapsed" | null>(null);
  const [batchStart, setBatchStart] = useState(total);

  useEffect(() => {
    const action = pending.current;
    pending.current = null;
    if (action === "collapsed") {
      // keep the button on screen instead of dropping the reader further down the page
      toggleRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
    } else if (action) {
      const target = listRef.current?.children[action.focus]?.querySelector<HTMLElement>(".project-shot");
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "center", behavior: reduceMotion ? "instant" : "smooth" });
    }
  }, [visible, reduceMotion]);

  const toggle = () => {
    if (left > 0) {
      pending.current = { focus: shown.length };
      setBatchStart(visible);
      setVisible(visible + PROJECTS_STEP);
    } else {
      pending.current = "collapsed";
      setBatchStart(total);
      setVisible(PROJECTS_VISIBLE);
    }
  };

  const entry = (project: Project, number: number, isFeatured = false) => (
    <ProjectEntry
      project={project}
      number={number}
      featured={isFeatured}
      revealDelay={number > batchStart ? ((number - 1 - batchStart) % 2) * 0.12 : 0}
      suspended={open !== null}
      onOpen={(start, opener) => setOpen({ project, start, opener })}
    />
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10"
        >
          <div className="mb-14 flex items-center gap-3">
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: "var(--accent-orange)",
                letterSpacing: "1px",
              }}
            >
              03 — Projects
            </span>
            <span className="h-px w-10" style={{ backgroundColor: "var(--border)" }} />
          </div>
          <h2
            id="projects-heading"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(28px, 6.6vw, 44px)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
            }}
          >
            Things I&apos;ve built.
          </h2>
        </motion.div>

        {entry(featured, 1, true)}

        {shown.length > 0 && (
          <ul
            id="project-list"
            ref={listRef}
            className="mt-10 grid list-none grid-cols-1 items-start gap-x-8 gap-y-14 pt-10 md:grid-cols-2 lg:mt-14 lg:gap-x-12 lg:gap-y-16 lg:pt-14"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            {shown.map((project, i) => {
              const alone = i === shown.length - 1 && shown.length % 2 === 1;
              const dropped = i % 2 === 1;
              return (
                <li
                  key={project.slug}
                  className={
                    alone
                      ? // a last card without a partner sits centered, at the same width
                        "md:col-span-2 md:w-[calc(50%-1rem)] md:justify-self-center lg:mt-12 lg:w-[calc(50%-1.5rem)]"
                      : dropped
                        ? "lg:translate-y-12"
                        : ""
                  }
                >
                  {entry(project, i + 2)}
                </li>
              );
            })}
          </ul>
        )}

        {total > PROJECTS_VISIBLE && (
          <div className="mt-14 flex justify-center lg:mt-20">
            <button
              ref={toggleRef}
              type="button"
              onClick={toggle}
              aria-expanded={left === 0}
              aria-controls="project-list"
              className="icon-btn cursor-pointer rounded-full px-6 py-3 text-sm"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {left > 0 ? `Show more (${left} left)` : "Show fewer"}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <Lightbox
            key={open.project.slug}
            project={open.project}
            start={open.start}
            opener={open.opener}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

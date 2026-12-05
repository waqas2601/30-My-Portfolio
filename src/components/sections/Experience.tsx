"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EXPERIENCE, type Experience as Entry } from "@/lib/constants";

/* Phones: rail on the left edge, date above the role.
   Desktop: date column, rail, then the story. */
const ROW = "relative grid grid-cols-1 gap-y-6 pl-9 md:grid-cols-[260px_minmax(0,1fr)] md:gap-x-28 md:pl-0";
const RAIL = "absolute left-0 flex w-3.5 justify-center md:left-[309px]";

const display = { fontFamily: "var(--font-display)", color: "var(--text-primary)" };
const mono = { fontFamily: "var(--font-mono)" };

function HighlightText({ text, link }: Entry["highlights"][number]) {
  if (!link || !text.includes(link.label)) return <>{text}</>;
  const [before, ...after] = text.split(link.label);
  return (
    <>
      {before}
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="break-words underline decoration-1 underline-offset-4"
        style={{ color: "var(--text-primary)", textDecorationColor: "var(--accent-orange)" }}
      >
        {link.label}
      </a>
      {after.join(link.label)}
    </>
  );
}

function TimelineEntry({ entry }: { entry: Entry }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const reduceMotion = useReducedMotion();
  const shown = inView || Boolean(reduceMotion);

  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : ({ opacity: 0, y: 16 } as const),
    animate: shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  const [start, ...rest] = entry.period.split(" to ");

  return (
    <li ref={ref} className={`${ROW} pb-16 md:pb-24`}>
      {/* rail: the line runs from this node down to the next one */}
      <span aria-hidden="true" className={`${RAIL} bottom-0 top-0`}>
        <motion.span
          data-line
          className="absolute -bottom-4 top-4 w-px origin-top"
          style={{ backgroundColor: "var(--accent-orange)" }}
          initial={reduceMotion ? false : { scaleY: 0 }}
          animate={{ scaleY: shown ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.4, delay: reduceMotion ? 0 : 0.2, ease: "easeInOut" }}
        />
        <motion.span
          data-node
          className="relative mt-2.5 h-3.5 w-3.5 rounded-full"
          style={{
            backgroundColor: "var(--accent-orange)",
            boxShadow: "0 0 0 5px var(--bg-secondary), 0 0 0 6px var(--border-accent)",
          }}
          initial={reduceMotion ? false : { scale: 0 }}
          animate={{ scale: shown ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        />
      </span>

      <motion.p {...reveal(0)} className="md:text-right" style={display}>
        <span
          className="block text-6xl md:text-7xl"
          style={{ fontWeight: 800, lineHeight: 1, letterSpacing: "-0.03em" }}
        >
          {start}
        </span>
        {rest.length > 0 && (
          <span
            className="mt-2 block text-xl md:text-2xl"
            style={{ fontWeight: 600, color: "var(--accent-orange)" }}
          >
            {" "}
            to {rest.join(" to ")}
          </span>
        )}
      </motion.p>

      <div className="min-w-0">
        <motion.div {...reveal(0.1)}>
          <h3
            className="mb-3 text-2xl sm:text-3xl lg:text-4xl"
            style={{ ...display, fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em" }}
          >
            {entry.role}
          </h3>
          <p className="mb-6 text-xs" style={{ ...mono, color: "var(--text-muted)" }}>
            {entry.place}
          </p>
          <p
            className="mb-10 max-w-xl text-lg leading-8 sm:text-xl"
            style={{ fontFamily: "var(--font-body)", color: "var(--text-primary)" }}
          >
            {entry.intro}
          </p>
        </motion.div>

        <ol className="list-none" style={{ borderBottom: "1px solid var(--border)" }}>
          {entry.highlights.map((highlight, i) => (
            <motion.li
              key={highlight.text}
              {...reveal(0.25 + i * 0.12)}
              className="flex gap-4 py-5 sm:gap-7 sm:py-6"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <span aria-hidden="true" className="pt-1 text-xs" style={{ ...mono, color: "var(--accent-orange)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className="min-w-0 text-base leading-7"
                style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)" }}
              >
                <HighlightText {...highlight} />
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </li>
  );
}

export default function Experience() {
  const reduceMotion = useReducedMotion();
  const fade = {
    initial: reduceMotion ? false : ({ opacity: 0, y: 16 } as const),
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" as const },
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div {...fade} className="mb-14">
          <div className="mb-14 flex items-center gap-3">
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: "var(--accent-orange)",
                letterSpacing: "1px",
              }}
            >
              04 — Experience
            </span>
            <span className="h-px w-10" style={{ backgroundColor: "var(--border)" }} />
          </div>
          <h2
            id="experience-heading"
            style={{
              ...display,
              fontWeight: 700,
              fontSize: "clamp(28px, 6.6vw, 44px)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            Work so far.
          </h2>
        </motion.div>

        <ol className="list-none">
          {EXPERIENCE.map((entry) => (
            <TimelineEntry key={`${entry.role}-${entry.period}`} entry={entry} />
          ))}
        </ol>

        {/* end of the line */}
        <motion.div {...fade} className={ROW}>
          <span aria-hidden="true" className={`${RAIL} top-2.5`}>
            <span className="relative flex h-3.5 w-3.5">
              <span
                data-pulse
                className="absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping"
                style={{ backgroundColor: "var(--accent-orange)" }}
              />
              <span className="relative h-3.5 w-3.5 rounded-full" style={{ backgroundColor: "var(--accent-orange)" }} />
            </span>
          </span>
          <p
            className="text-lg md:col-start-2"
            style={{ ...display, fontWeight: 700, lineHeight: "34px" }}
          >
            Open to new projects.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

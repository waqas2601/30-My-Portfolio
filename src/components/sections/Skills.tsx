"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { CORE_SKILLS, SKILL_GROUPS, type Skill } from "@/lib/constants";
import SkillPill from "@/components/ui/SkillPill";

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
      delay: index * 0.15,
      delayChildren: index * 0.15 + 0.1,
      staggerChildren: 0.04,
    },
  }),
};

const pillVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export default function Skills() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : "hidden";
  // only one tooltip is open at a time
  const [openSkill, setOpenSkill] = useState<string | null>(null);
  const close = useCallback(() => setOpenSkill(null), []);

  const renderPills = (skills: readonly Skill[], large = false) =>
    skills.map((skill) => (
      <motion.li
        key={skill.name}
        variants={pillVariants}
        className="relative"
        style={{ zIndex: openSkill === skill.name ? 20 : undefined }}
      >
        <SkillPill
          skill={skill}
          large={large}
          open={openSkill === skill.name}
          onOpen={() => setOpenSkill(skill.name)}
          onClose={close}
        />
      </motion.li>
    ));

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="skills-band section-padding relative"
    >
      <span aria-hidden="true" className="band-edge top-0" />
      <span aria-hidden="true" className="band-edge bottom-0" />

      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="mb-14 flex items-center gap-3">
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: "var(--band-accent)",
                letterSpacing: "1px",
              }}
            >
              02 — Skills
            </span>
            <span className="h-px w-10" style={{ backgroundColor: "var(--band-line)" }} />
          </div>

          <h2
            id="stack-heading"
            className="mb-3"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(28px, 6.6vw, 44px)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "var(--band-text)",
            }}
          >
            The stack I work in.
          </h2>
          <p
            className="mb-12 text-base leading-7"
            style={{ fontFamily: "var(--font-body)", color: "var(--band-muted)" }}
          >
            What I use to take a project from screen to server.
          </p>
        </motion.div>

        <motion.div
          custom={0}
          variants={rowVariants}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <h3
            className="mb-5 text-xs uppercase tracking-widest"
            style={{ fontFamily: "var(--font-mono)", color: "var(--band-muted)" }}
          >
            Core
          </h3>
          <ul className="flex list-none flex-wrap gap-3">{renderPills(CORE_SKILLS, true)}</ul>
        </motion.div>

        <h3
          className="mb-5 text-xs uppercase tracking-widest"
          style={{ fontFamily: "var(--font-mono)", color: "var(--band-muted)" }}
        >
          Also work with
        </h3>
        <div style={{ borderBottom: "1px solid var(--band-line)" }}>
          {SKILL_GROUPS.map((group, index) => (
            <motion.div
              key={group.name}
              custom={index + 1}
              variants={rowVariants}
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="grid grid-cols-1 gap-5 py-[26px] md:grid-cols-[300px_1fr] md:gap-10 lg:grid-cols-[340px_1fr] md:py-8"
              style={{ borderTop: "1px solid var(--band-line)" }}
            >
              <div className="flex items-start gap-2">
                <h4
                  className="text-2xl lg:text-3xl"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    color: "var(--band-text)",
                  }}
                >
                  {group.name}
                </h4>
                <span
                  aria-hidden="true"
                  className="text-xs"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--band-accent)" }}
                >
                  {String(group.skills.length).padStart(2, "0")}
                </span>
              </div>

              <ul className="flex list-none flex-wrap content-start gap-3">
                {renderPills(group.skills)}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

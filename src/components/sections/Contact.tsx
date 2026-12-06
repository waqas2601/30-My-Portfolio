"use client";

import { motion, useReducedMotion } from "framer-motion";
import ContactForm from "@/components/contact/ContactForm";
import DirectLinks from "@/components/contact/DirectLinks";
import "@/components/contact/contact.css";

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : ({ opacity: 0, y: 16 } as const),
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="skills-band section-padding relative overflow-hidden"
    >
      <span aria-hidden="true" className="band-edge top-0" />
      <span aria-hidden="true" className="band-edge bottom-0" />

      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div {...reveal()} className="mb-14">
          <div className="mb-14 flex items-center gap-3">
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: "var(--band-accent)",
                letterSpacing: "1px",
              }}
            >
              05 — Contact
            </span>
            <span className="h-px w-10" style={{ backgroundColor: "var(--band-line)" }} />
          </div>

          <h2
            id="contact-heading"
            className="max-w-3xl"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(30px, 8.4vw, 64px)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            Got something in{" "}
            <span className="relative inline-block">
              mind?
              {/* hand-drawn underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 20"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full overflow-visible"
              >
                <motion.path
                  d="M4 13 C48 6 118 4 196 9 C160 11 112 13 72 18"
                  fill="none"
                  stroke="var(--band-accent)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.4, ease: "easeInOut" }}
                />
              </svg>
            </span>
          </h2>
          <p
            className="mt-6 max-w-md text-lg leading-8"
            style={{ fontFamily: "var(--font-body)", color: "var(--band-muted)" }}
          >
            Tell me a bit about it and I&apos;ll get back to you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
          <motion.div {...reveal(0.1)} className="min-w-0">
            <ContactForm />
          </motion.div>
          <motion.div {...reveal(0.2)} className="min-w-0">
            <DirectLinks />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

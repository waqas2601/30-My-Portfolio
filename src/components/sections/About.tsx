"use client";

import { motion } from "framer-motion";
import { PERSONAL } from "@/lib/constants";
import CountUp from "@/components/ui/CountUp";
import PhotoFrame from "@/components/ui/PhotoFrame";

const STATS = [
  { value: 1, label: "Years" },
  { value: 6, label: "Projects" },
  { value: 10, label: "Technologies" },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

const paragraphStyle = {
  fontFamily: "var(--font-body)",
  color: "var(--text-muted)",
};

export default function About() {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div {...reveal()} className="mb-14 flex items-center gap-3">
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--accent-orange)",
              letterSpacing: "1px",
            }}
          >
            01 — About
          </span>
          <span className="h-px w-10" style={{ backgroundColor: "var(--border)" }} />
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left: photo */}
          <motion.div {...reveal()} className="mx-auto w-full max-w-[400px] pr-3 lg:mx-0">
            <PhotoFrame src="/photo.jpg" alt={`Portrait of ${PERSONAL.name}`} />
          </motion.div>

          {/* Right: content */}
          <motion.div {...reveal(0.1)}>
            <h2
              className="mb-2"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(24px, 6.6vw, 40px)",
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                color: "var(--text-primary)",
              }}
            >
              I&apos;m Muhammad Waqas
            </h2>
            <p
              className="mb-6 text-sm"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--accent-orange)",
                letterSpacing: "0.5px",
              }}
            >
              {PERSONAL.role}
            </p>

            <div className="mb-8 flex max-w-xl flex-col gap-4 text-base leading-7" style={paragraphStyle}>
              <p>
                I build web apps that people actually use: booking systems, a real estate
                platform, a live transcription tool. I like owning a project from the
                database to the last pixel.
              </p>
              <p>
                Most of my work is React and Next.js on the front, Laravel or Node on the
                back. I care about the small details, the ones nobody notices until
                they&apos;re wrong.
              </p>
            </div>

            <a
              href="/resume.pdf"
              download="Muhammad_Waqas_Resume.pdf"
              className="btn-accent inline-flex items-center rounded-md px-6 py-3 text-sm"
              style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
            >
              Download Resume
            </a>

            <dl
              className="mt-12 grid max-w-xl grid-cols-[1fr_1fr_1.35fr] pt-8"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col-reverse justify-end ${i > 0 ? "pl-4 sm:pl-6" : ""}`}
                  style={{ borderLeft: i > 0 ? "1px solid var(--border)" : undefined }}
                >
                  <dt
                    className="mt-1 text-[11px] sm:text-xs"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
                  >
                    {stat.label}
                  </dt>
                  <dd
                    className="text-3xl sm:text-5xl"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                    }}
                  >
                    <CountUp to={stat.value} suffix="+" />
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

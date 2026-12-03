"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PERSONAL } from "@/lib/constants";

const STATS = [
  { value: "1+", label: "Years Experience" },
  { value: "6+", label: "Projects Built" },
  { value: "10+", label: "Technologies" },
];

export default function About() {
  return (
    <section
      id="about"
      className="section-padding relative px-6 sm:px-10 lg:px-20"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex items-center gap-3"
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--accent-cyan)",
              letterSpacing: "1px",
            }}
          >
            01 — About
          </span>
          <span style={{ height: "1px", width: "40px", backgroundColor: "var(--border)" }} />
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left: photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-[420px] lg:mx-0"
          >
            <div
              className="relative w-full overflow-hidden rounded-2xl"
              style={{
                aspectRatio: "4 / 5",
                border: "1px solid var(--border-accent)",
                boxShadow: "0 24px 60px -24px rgba(0, 0, 0, 0.35)",
                backgroundColor: "var(--bg-card)",
              }}
            >
              <Image
                src="/photo.jpg"
                alt={PERSONAL.name}
                fill
                sizes="(max-width: 1024px) 80vw, 420px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </motion.div>

          {/* Right: content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2
              className="mb-2"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(30px, 4vw, 44px)",
                letterSpacing: "-0.02em",
                color: "var(--text-primary)",
              }}
            >
              I&apos;m Muhammad Waqas
            </h2>
            <p
              className="mb-6"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "14px",
                color: "var(--accent-cyan)",
                letterSpacing: "0.5px",
              }}
            >
              {PERSONAL.role}
            </p>

            <p
              className="mb-4"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "16px",
                lineHeight: 1.75,
                color: "var(--text-muted)",
              }}
            >
              I build full-stack web applications that are fast, accessible, and
              genuinely useful, from real estate platforms to booking systems
              and everything in between. My focus is clean architecture,
              thoughtful UI, and code that holds up in production.
            </p>
            <p
              className="mb-8"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "16px",
                lineHeight: 1.75,
                color: "var(--text-muted)",
              }}
            >
              Comfortable across the stack: React and Next.js on the
              frontend, Laravel and Node.js on the backend, with MongoDB,
              MySQL and Supabase for data. I like shipping things that work,
              not just things that look good in a demo.
            </p>

            <a
              href="/resume.pdf"
              download
              className="mb-10 inline-flex items-center gap-2 rounded-md px-6 py-3"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                letterSpacing: "0.5px",
                color: "var(--bg-primary)",
                backgroundColor: "var(--accent-cyan)",
                transition: "opacity 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.opacity = "0.85";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
              }}
            >
              Download Resume
            </a>

            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl px-3 py-5 text-center sm:px-4"
                  style={{
                    border: "1px solid var(--border)",
                    backgroundColor: "var(--bg-card)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 800,
                      fontSize: "clamp(22px, 3vw, 30px)",
                      color: "var(--accent-cyan)",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="mt-1"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      color: "var(--text-muted)",
                      letterSpacing: "0.3px",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

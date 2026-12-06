"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";
import { PERSONAL } from "@/lib/constants";
import dynamic from "next/dynamic";
import { useIntroDone } from "@/components/ui/HomeShell";
import TypingText from "@/components/ui/TypingText";
import HeroAvatar from "@/components/ui/HeroAvatar";

// loaded after the page and the intro, in the browser only: the page never waits for it
const ParticlesBackground = dynamic(() => import("@/components/ui/ParticlesBackground"), { ssr: false });

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-6.98-5.94-8.68-2.91V8.48z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}

const SOCIALS = [
  { label: "GitHub", href: PERSONAL.github, icon: <GithubIcon /> },
  { label: "LinkedIn", href: PERSONAL.linkedin, icon: <LinkedinIcon /> },
  { label: "Email", href: `mailto:${PERSONAL.email}`, icon: <MailIcon /> },
];

export default function Hero() {
  const { theme } = useTheme();
  const intro = useIntroDone();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden py-32"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      {/* starts after the intro lifts, so it never competes with the first load */}
      {intro && <ParticlesBackground theme={theme} />}

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        {/* Left: text */}
        <div>
          <motion.h1
            // slide only, never transparent: the headline is the first thing the page paints
            initial={{ y: 16 }}
            animate={intro ? { y: 0 } : undefined}
            transition={{ duration: 0.6 }}
            className="mb-6 text-[clamp(30px,11vw,64px)] lg:text-[clamp(40px,5vw,64px)]"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ color: "var(--text-primary)" }}>Hi There,</span>
            <br />
            <span style={{ color: "var(--text-primary)" }}>I&apos;m <br className="lg:hidden" />Muhammad</span>
            <br />
            <span style={{ color: "var(--accent-orange)" }}>Waqas.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={intro ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 flex items-center gap-2"
            style={{ minHeight: "28px" }}
          >
            <span style={{ color: "var(--accent-orange)", fontFamily: "var(--font-mono)" }}>{">"}</span>
            <TypingText />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={intro ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-10 flex flex-wrap items-center gap-3"
          >
            <div
              className="flex items-center gap-2 rounded-full px-4 py-2"
              style={{ border: "1px solid var(--border)", backgroundColor: "var(--bg-card)" }}
            >
              <span style={{ fontSize: "13px" }}>📍</span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  color: "var(--text-muted)",
                  letterSpacing: "0.3px",
                }}
              >
                {PERSONAL.location}
              </span>
            </div>

            <div
              className="flex items-center gap-2 rounded-full px-4 py-2"
              style={{ border: "1px solid var(--border-accent)", backgroundColor: "var(--bg-card)" }}
            >
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--accent-orange)" }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  color: "var(--text-muted)",
                  letterSpacing: "0.3px",
                }}
              >
                Available for work
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={intro ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-3"
          >
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.label === "Email" ? undefined : "_blank"}
                rel={social.label === "Email" ? undefined : "noopener noreferrer"}
                aria-label={social.label}
                className="icon-btn flex h-11 w-11 items-center justify-center rounded-full"
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right: avatar */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={intro ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          <HeroAvatar />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={intro ? { opacity: 1 } : undefined}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            color: "var(--text-dim)",
            letterSpacing: "2px",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "24px",
            backgroundColor: "var(--accent-orange)",
          }}
        />
      </motion.div>
    </section>
  );
}

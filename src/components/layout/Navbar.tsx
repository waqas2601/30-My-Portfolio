"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";
import { NAV_LINKS } from "@/lib/constants";
import { useIntroDone } from "@/components/ui/HomeShell";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const intro = useIntroDone();

  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // while the mobile menu is open: page stays still, Escape closes, Tab stays inside
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";

    const close = () => {
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [
        ...(navRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []),
        ...(menuRef.current?.querySelectorAll<HTMLElement>("a[href]") ?? []),
      ].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const at = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (at <= 0 ? items.length - 1 : at - 1) : (at + 1) % items.length;
      e.preventDefault();
      items[next].focus();
    };
    // the menu is hidden above 768px, so close it if the window grows
    const onResize = () => window.innerWidth > 768 && setMenuOpen(false);

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        ref={navRef}
        aria-label="Main"
        initial={{ y: -80, opacity: 0 }}
        animate={intro ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: "70px",
          transition: "background-color 0.3s ease, border-color 0.3s ease",
          backgroundColor: scrolled
            ? "color-mix(in srgb, var(--bg-primary) 85%, transparent)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled
            ? `1px solid var(--border)`
            : "1px solid transparent",
        }}
      >
        <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "20px",
            fontWeight: 800,
            color: "var(--text-primary)",
            textDecoration: "none",
            letterSpacing: "-0.5px",
          }}
        >
          MW<span style={{ color: "var(--accent-orange)" }}>.</span>
        </Link>

        {/* Desktop nav */}
        <ul
          style={{
            display: "flex",
            gap: "32px",
            listStyle: "none",
            alignItems: "center",
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="nav-link text-sm"
                style={{
                  fontFamily: "var(--font-mono)",
                  textDecoration: "none",
                  letterSpacing: "0.3px",
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="icon-btn flex h-10 w-10 cursor-pointer items-center justify-center rounded-full"
            style={{ fontSize: "16px" }}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* Let's Talk */}
          <a
            href="#contact"
            className="btn-accent whitespace-nowrap rounded-md px-4 py-2.5 text-sm sm:px-5"
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Let&apos;s Talk
          </a>

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none",
              flexDirection: "column",
              gap: "5px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px",
            }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span
              style={{
                width: "22px",
                height: "1.5px",
                backgroundColor: "var(--text-primary)",
                display: "block",
                transition: "all 0.3s ease",
                transform: menuOpen ? "rotate(45deg) translateY(6px)" : "none",
              }}
            />
            <span
              style={{
                width: "22px",
                height: "1.5px",
                backgroundColor: "var(--text-primary)",
                display: "block",
                transition: "all 0.3s ease",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                width: "22px",
                height: "1.5px",
                backgroundColor: "var(--text-primary)",
                display: "block",
                transition: "all 0.3s ease",
                transform: menuOpen
                  ? "rotate(-45deg) translateY(-6px)"
                  : "none",
              }}
            />
          </button>
        </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          ref={menuRef}
          id="mobile-menu"
          className="mobile-menu px-6 py-6"
          style={{
            position: "fixed",
            top: "70px",
            left: 0,
            right: 0,
            zIndex: 999,
            backgroundColor: "var(--bg-primary)",
            borderBottom: "1px solid var(--border)",
            display: "none",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "14px",
                color: "var(--text-primary)",
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      )}
    </>
  );
}

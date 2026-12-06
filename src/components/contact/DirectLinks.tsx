"use client";

import { useEffect, useRef, useState } from "react";
import { LuArrowUpRight, LuCheck, LuCopy } from "react-icons/lu";
import { CONTACT_LINKS, PERSONAL } from "@/lib/constants";

const mono = { fontFamily: "var(--font-mono)" };

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // no clipboard API (for example when the site is opened over plain http)
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

export default function DirectLinks() {
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = async (button: HTMLButtonElement) => {
    const ok = await copyText(PERSONAL.email);
    button.focus({ preventScroll: true });
    setCopy(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopy("idle"), 2000);
  };

  const label = { idle: "Copy email", copied: "Copied", failed: "Could not copy" }[copy];

  return (
    <div>
      <ul className="list-none" style={{ borderBottom: "1px solid var(--band-line)" }}>
        {CONTACT_LINKS.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="contact-row contact-link flex items-center justify-between gap-4 py-5"
            >
              <span className="min-w-0">
                <span className="mb-1 block text-xs uppercase tracking-widest" style={{ ...mono, color: "var(--band-muted)" }}>
                  {link.label}
                </span>
                <span className="block break-words text-sm sm:text-base" style={{ ...mono, color: "var(--band-text)" }}>
                  {link.value}
                </span>
              </span>
              <LuArrowUpRight aria-hidden="true" className="contact-arrow shrink-0 text-2xl" />
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={(e) => copyEmail(e.currentTarget)}
          className="contact-link contact-quiet inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs"
          style={{ ...mono, border: "1px solid var(--band-line)" }}
        >
          {copy === "copied" ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
          {label}
        </button>
        <span className="text-xs" style={{ ...mono, color: "var(--band-muted)" }}>
          {PERSONAL.location}
        </span>
      </div>
      <span aria-live="polite" className="sr-only">
        {copy === "copied" && "Email address copied."}
        {copy === "failed" && "Could not copy the email address."}
      </span>
    </div>
  );
}

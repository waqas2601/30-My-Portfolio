"use client";

import { useEffect, useState } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

const WORDS = ["Full Stack Developer", "React Developer", "Laravel Developer"];

export default function TypingText() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const reduceMotion = useReducedMotionSafe();

  useEffect(() => {
    if (reduceMotion) return;
    const current = WORDS[wordIndex];

    if (!deleting && text === current) {
      const timeout = setTimeout(() => setDeleting(true), 1600);
      return () => clearTimeout(timeout);
    }

    if (deleting && text === "") {
      const timeout = setTimeout(() => {
        setDeleting(false);
        setWordIndex((prev) => (prev + 1) % WORDS.length);
      }, 300);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(
      () => {
        setText((prev) =>
          deleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
        );
      },
      deleting ? 35 : 80
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, reduceMotion]);

  return (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "clamp(15px, 2vw, 19px)",
        color: "var(--text-muted)",
        letterSpacing: "0.3px",
      }}
    >
      {reduceMotion ? WORDS[0] : text}
      {!reduceMotion && (
        <span style={{ color: "var(--accent-orange)", animation: "blink 1s step-end infinite" }}>|</span>
      )}
    </span>
  );
}

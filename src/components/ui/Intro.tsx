"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

export default function Intro({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const reduceMotion = useReducedMotionSafe();
  // less motion: no intro at all, the page is simply there
  const show = !dismissed && !reduceMotion;

  useEffect(() => {
    if (reduceMotion) {
      onDone();
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          timers.push(
            setTimeout(() => {
              setDismissed(true);
              onDone();
            }, 400)
          );
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => {
      clearInterval(interval);
      timers.forEach(clearTimeout);
    };
  }, [onDone, reduceMotion]);

  // keep the page still while the cover is up
  useEffect(() => {
    if (!show) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="intro-cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "#121010",
            zIndex: 99999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "48px",
          }}
        >
          {/* Initials */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(64px, 12vw, 120px)",
              fontWeight: 800,
              letterSpacing: "-4px",
              color: "#F2ECE2",
              lineHeight: 1,
            }}
          >
            MW
            <span style={{ color: "#FF6A3D" }}>.</span>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            style={{ width: "200px" }}
          >
            <div
              style={{
                width: "100%",
                height: "1px",
                backgroundColor: "rgba(255,255,255,0.08)",
                borderRadius: "1px",
                overflow: "hidden",
              }}
            >
              <motion.div
                style={{
                  height: "100%",
                  backgroundColor: "#FF6A3D",
                  borderRadius: "1px",
                  width: `${progress}%`,
                  transition: "width 0.03s linear",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "10px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  color: "rgba(255,255,255,0.2)",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                }}
              >
                Loading
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  color: "#FF6A3D",
                }}
              >
                {progress}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";
import type { Project } from "@/lib/constants";
import ProjectScreen, { screenCount } from "@/components/projects/ProjectScreen";

const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;
const mono = { fontFamily: "var(--font-mono)" };

type Props = {
  project: Project;
  start: number;
  opener: HTMLElement;
  onClose: () => void;
};

export default function Lightbox({ project, start, opener, onClose }: Props) {
  const count = screenCount(project);
  const [[index, direction], setPage] = useState([start, 0]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const step = (by: number) => setPage(([i]) => [(i + by + count) % count, by]);

  // lock page scroll while open, then hand focus back to whatever opened us
  useEffect(() => {
    const root = document.documentElement;
    const { body } = document;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus();
    return () => {
      root.style.overflow = "";
      body.style.overflow = "";
      body.style.paddingRight = "";
      opener.focus({ preventScroll: true });
    };
  }, [opener]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") setPage(([i]) => [(i - 1 + count) % count, -1]);
      else if (e.key === "ArrowRight") setPage(([i]) => [(i + 1) % count, 1]);
      else if (e.key === "Tab") {
        const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>("button") ?? []).filter(
          (el) => el.offsetParent !== null
        );
        if (!items.length) return;
        const at = items.indexOf(document.activeElement as HTMLElement);
        const next = e.shiftKey ? (at <= 0 ? items.length - 1 : at - 1) : (at + 1) % items.length;
        e.preventDefault();
        items[next].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [count, onClose]);

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshots`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
      className="fixed inset-0 flex flex-col gap-3 p-4 sm:gap-4 sm:p-6"
      style={{ zIndex: 5000, backgroundColor: "rgba(11, 9, 9, 0.97)", color: "#f2ece2", overscrollBehavior: "contain" }}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-base sm:text-xl" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
            {project.title}
          </p>
          <p aria-live="polite" className="text-xs" style={{ ...mono, color: "#b5ada1" }}>
            {index + 1} / {count}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="lightbox-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl"
        >
          <LuX aria-hidden="true" />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous screen"
          className="lightbox-btn hidden h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl sm:flex"
        >
          <LuChevronLeft aria-hidden="true" />
        </button>

        <motion.div
          data-stage
          drag={count > 1 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.6}
          dragSnapToOrigin
          onDragEnd={(_, info) => {
            if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) step(1);
            else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) step(-1);
          }}
          className="relative h-full min-w-0 flex-1 cursor-grab overflow-hidden active:cursor-grabbing"
          style={{ touchAction: "none" }}
        >
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={{
                // same push as the project cards: old screen leaves as the new one arrives
                enter: (d: number) => ({ x: `${d * 100}%` }),
                center: { x: "0%" },
                exit: (d: number) => ({ x: `${d * -100}%` }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.65, 0, 0.35, 1] }}
              className="pointer-events-none absolute inset-0 select-none"
            >
              <ProjectScreen project={project} index={index} sizes="100vw" fit="contain" />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next screen"
          className="lightbox-btn hidden h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl sm:flex"
        >
          <LuChevronRight aria-hidden="true" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous screen"
          className="lightbox-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl sm:hidden"
        >
          <LuChevronLeft aria-hidden="true" />
        </button>
        <div className="min-w-0 flex-1 overflow-x-auto">
          <div className="mx-auto flex w-max gap-2 p-1">
            {Array.from({ length: count }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage([i, i > index ? 1 : -1])}
                aria-label={`Screen ${i + 1}`}
                aria-current={i === index}
                className="lightbox-btn relative aspect-[16/10] w-14 shrink-0 overflow-hidden rounded-md sm:w-24"
                style={{
                  borderColor: i === index ? "#ff6a3d" : undefined,
                  borderWidth: i === index ? 2 : 1,
                  opacity: i === index ? 1 : 0.55,
                }}
              >
                <span aria-hidden="true" className="absolute inset-0 block">
                  <ProjectScreen project={project} index={i} sizes="96px" />
                </span>
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next screen"
          className="lightbox-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl sm:hidden"
        >
          <LuChevronRight aria-hidden="true" />
        </button>
      </div>
    </motion.div>,
    document.body
  );
}

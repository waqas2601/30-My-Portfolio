"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Skill } from "@/lib/constants";

const EDGE_GAP = 8;
const NAVBAR_HEIGHT = 70;

type Props = {
  skill: Skill;
  large?: boolean;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export default function SkillPill({ skill, large, open, onOpen, onClose }: Props) {
  const id = useId();
  const wrapRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const tapRef = useRef({ touch: false, wasOpen: false });
  const [position, setPosition] = useState({ shift: 0, below: false });
  const hasTip = Boolean(skill.usedIn);
  const visible = hasTip && open;

  // keep the tooltip inside the screen: nudge sideways, flip below if needed
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const tip = tipRef.current;
    if (!visible || !wrap || !tip) return;
    const anchor = wrap.getBoundingClientRect();
    const width = tip.offsetWidth;
    const screen = document.documentElement.clientWidth;
    const left = anchor.left + anchor.width / 2 - width / 2;
    const clamped = Math.max(EDGE_GAP, Math.min(left, screen - width - EDGE_GAP));
    setPosition({
      shift: clamped - left,
      below: anchor.top - tip.offsetHeight < NAVBAR_HEIGHT + EDGE_GAP,
    });
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const onOutside = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [visible, onClose]);

  const content = (
    <>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        {skill.icons.map(({ Icon, color }) => (
          <Icon
            key={color + skill.name}
            className={`skill-icon shrink-0 ${large ? "h-5 w-5" : "h-4 w-4"}`}
            style={{ "--brand": color } as CSSProperties}
          />
        ))}
      </span>
      {skill.name}
    </>
  );

  const className = `skill-pill inline-flex items-center rounded-full ${
    large ? "gap-3 px-6 py-3.5 text-base" : "gap-2 px-4 py-2 text-sm"
  }`;
  const style = { fontFamily: "var(--font-mono)" };

  if (!hasTip) {
    return (
      <span tabIndex={0} className={`${className} cursor-default`} style={style}>
        {content}
      </span>
    );
  }

  return (
    <span
      ref={wrapRef}
      className="relative inline-block"
      onPointerEnter={(e) => e.pointerType === "mouse" && onOpen()}
      onPointerLeave={(e) => e.pointerType === "mouse" && onClose()}
    >
      <button
        type="button"
        aria-describedby={id}
        data-open={visible}
        className={`${className} cursor-pointer`}
        style={style}
        onPointerDown={(e) => {
          tapRef.current = { touch: e.pointerType !== "mouse", wasOpen: visible };
        }}
        onClick={() => {
          const { touch, wasOpen } = tapRef.current;
          tapRef.current = { touch: false, wasOpen: false };
          if (touch && wasOpen) onClose();
          else onOpen();
        }}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && onOpen()}
        onBlur={onClose}
      >
        {content}
      </button>

      {/* the padding bridges the gap so the pointer can move onto the tooltip */}
      <span
        ref={tipRef}
        id={id}
        role="tooltip"
        hidden={!visible}
        className={`absolute left-1/2 z-10 w-max max-w-[240px] ${
          position.below ? "top-full pt-2" : "bottom-full pb-2"
        }`}
        style={{ transform: `translateX(calc(-50% + ${position.shift}px))` }}
      >
        <span
          className="block rounded-lg px-3 py-2 text-left text-xs leading-5"
          style={{
            fontFamily: "var(--font-body)",
            backgroundColor: "var(--band-text)",
            color: "var(--band-bg)",
            boxShadow: "0 12px 24px -12px rgba(0, 0, 0, 0.8)",
          }}
        >
          <span
            className="block text-[10px] uppercase tracking-wider"
            style={{ fontFamily: "var(--font-mono)", opacity: 0.7 }}
          >
            Used in
          </span>
          {skill.usedIn?.join(", ")}
        </span>
      </span>
    </span>
  );
}

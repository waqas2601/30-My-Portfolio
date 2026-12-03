"use client";

import { useState } from "react";
import Image from "next/image";

type Status = "loading" | "loaded" | "missing";

export default function PhotoFrame({ src, alt }: { src: string; alt: string }) {
  const [status, setStatus] = useState<Status>("loading");

  return (
    <div className="group relative aspect-[4/5] w-full">
      {/* thin orange outline, offset behind the print */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl"
        style={{ border: "1px solid var(--accent-orange)" }}
      />

      <div
        className="relative h-full w-full rotate-2 overflow-hidden rounded-2xl transition-transform duration-500 ease-out group-hover:rotate-0"
        style={{
          border: "1px solid var(--border)",
          backgroundColor: "var(--bg-card)",
          boxShadow: "0 24px 48px -24px rgba(96, 56, 28, 0.35)",
        }}
      >
        {/* placeholder sits underneath, so a broken image is never visible */}
        {status !== "loaded" && (
          <div
            role={status === "missing" ? "img" : undefined}
            aria-label={status === "missing" ? alt : undefined}
            className="absolute inset-0 flex items-center justify-center text-6xl"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              color: "var(--text-primary)",
            }}
          >
            MW<span style={{ color: "var(--accent-orange)" }}>.</span>
          </div>
        )}

        {status !== "missing" && (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 90vw, 420px"
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("missing")}
            className="object-cover"
            style={{ opacity: status === "loaded" ? 1 : 0 }}
          />
        )}
      </div>
    </div>
  );
}

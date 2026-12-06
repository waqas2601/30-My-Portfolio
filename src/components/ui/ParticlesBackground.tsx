"use client";

import { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

async function initEngine(engine: Engine) {
  await loadSlim(engine);
}

export default function ParticlesBackground({ theme }: { theme: "light" | "dark" }) {
  const dotColor = theme === "dark" ? "#f2ece2" : "#14110f";
  const particleOpacity = theme === "dark" ? 0.45 : 0.55;
  const linkOpacity = theme === "dark" ? 0.18 : 0.25;

  // this component only runs in the browser, so these can be read directly
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.matchMedia("(max-width: 767px)").matches;

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      // stop drawing when the tab is hidden or the hero is scrolled out of view
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,
      background: { color: { value: "transparent" } },
      detectRetina: true,
      particles: {
        number: {
          value: small ? 40 : 70,
          density: { enable: true, width: 1440, height: 900 },
        },
        // tsparticles v4 reads dot color from `paint`, not `color`
        paint: { fill: { enable: true, color: { value: dotColor } } },
        opacity: { value: particleOpacity },
        size: { value: { min: 1, max: 2.5 } },
        links: {
          enable: true,
          color: dotColor,
          distance: 140,
          opacity: linkOpacity,
          width: 1,
        },
        move: {
          enable: !still,
          speed: 0.5,
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "out" },
        },
      },
      interactivity: {
        events: {
          onHover: { enable: !still, mode: "repulse" },
          resize: { enable: true },
        },
        modes: {
          repulse: {
            distance: 110,
            duration: 0.4,
            factor: 60,
            speed: 1,
            easing: "ease-out-quad",
          },
        },
      },
    }),
    [dotColor, particleOpacity, linkOpacity, still, small]
  );

  return (
    <ParticlesProvider init={initEngine}>
      <Particles
        id="hero-particles"
        options={options}
        className="pointer-events-none absolute inset-0"
      />
    </ParticlesProvider>
  );
}

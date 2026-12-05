import { useEffect, useState, useSyncExternalStore } from "react";

export const SLIDE_MS = 3500;

function subscribeVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

/* Auto-advancing index. `offset` delays the first step after every resume, so
   neighbouring projects never change at the same moment. */
export function useCarousel(count: number, offset: number, paused: boolean) {
  const [state, setState] = useState({ index: 0, first: true });
  const tabHidden = useSyncExternalStore(
    subscribeVisibility,
    () => document.hidden,
    () => false
  );
  const running = !paused && !tabHidden && count > 1;
  const duration = SLIDE_MS + (state.first ? offset : 0);

  // after a pause, the next step is a "first" step again
  const [wasRunning, setWasRunning] = useState(running);
  if (wasRunning !== running) {
    setWasRunning(running);
    if (!running) setState((s) => ({ ...s, first: true }));
  }

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setState((s) => ({ index: (s.index + 1) % count, first: false })),
      duration
    );
    return () => clearTimeout(timer);
  }, [running, duration, count, state.index]);

  return {
    index: Math.min(state.index, count - 1),
    running,
    duration,
    goTo: (index: number) => setState({ index, first: true }),
  };
}

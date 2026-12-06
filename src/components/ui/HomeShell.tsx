"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { MotionConfig } from "framer-motion";
import Intro from "@/components/ui/Intro";

// true once the intro has started to lift; hero and navbar animate in after that.
// The default is true so pages without an intro (like the 404) are never held back.
const IntroContext = createContext(true);
export const useIntroDone = () => useContext(IntroContext);

/**
 * The real page always renders (so it is in the server HTML). The intro is only a
 * cover on top of it, and the entrance animations wait for it to lift.
 * "user" makes Framer Motion skip movement when the visitor asked for less motion.
 */
export default function HomeShell({ children }: { children: React.ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  const handleDone = useCallback(() => setIntroDone(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={introDone}>
        {children}
        <Intro onDone={handleDone} />
      </IntroContext.Provider>
    </MotionConfig>
  );
}

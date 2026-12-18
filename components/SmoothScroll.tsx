"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let lenis: Lenis | undefined;
    function syncMotion() {
      lenis?.destroy();
      if (motion.matches) {
        lenis = new Lenis({
          autoRaf: true,
          autoToggle: true,
          duration: 1.1,
          stopInertiaOnNavigate: true,
        });
      }
    }
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      motion.removeEventListener("change", syncMotion);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}

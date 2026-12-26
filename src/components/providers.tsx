"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import { useEffect } from "react";
import { useReducedMotion } from "@/lib/preferences";
import { setLenis, travel } from "@/lib/scroll";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

export function Providers({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion={reduced ? "always" : "never"}>
        {children}
        <SmoothScroll enabled={!reduced} />
      </MotionConfig>
    </LazyMotion>
  );
}

/** Weighted scrolling for mouse and trackpad only. Touch keeps native scrolling. */
function SmoothScroll({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let cancelled = false;
    let destroy = () => {};

    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: travel });
      setLenis(lenis);
      destroy = () => {
        lenis.destroy();
        setLenis(null);
      };
    });

    return () => {
      cancelled = true;
      destroy();
    };
  }, [enabled]);

  return null;
}

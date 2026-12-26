"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const CHANGE = "preferences-change";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_QUERY);
  window.addEventListener(CHANGE, onChange);
  query.addEventListener("change", onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    query.removeEventListener("change", onChange);
  };
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private browsing: the choice lasts for this page only.
  }
  window.dispatchEvent(new Event(CHANGE));
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  save("theme", theme);
}

export function setMotionOff(off: boolean) {
  document.documentElement.dataset.motion = off ? "off" : "on";
  save("motion", off ? "off" : "on");
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.theme === "light" ? "light" : "dark"),
    () => "dark",
  );
}

/** True when the visitor turned motion off here. */
export function useMotionOff() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.motion === "off",
    () => false,
  );
}

/** True when the operating system asks for reduced motion. */
export function useSystemReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

export function useReducedMotion() {
  const off = useMotionOff();
  const system = useSystemReducedMotion();
  return off || system;
}

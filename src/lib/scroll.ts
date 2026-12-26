import type Lenis from "lenis";

/** Fixed travel time, so long and short jumps arrive equally fast. */
export const travel = { duration: 1.1, easing: (t: number) => 1 - Math.pow(1 - t, 4) };

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function pauseScroll(paused: boolean) {
  if (paused) lenis?.stop();
  else lenis?.start();
}

export function scrollToPosition(top: number) {
  if (lenis) lenis.scrollTo(top, travel);
  else window.scrollTo({ top, behavior: "smooth" });
}

/** Scrolls to a section and moves keyboard focus to it. Returns false when it is not on this page. */
export function goToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;
  history.pushState(null, "", `#${id}`);
  if (lenis) lenis.scrollTo(target, travel);
  else target.scrollIntoView();
  target.focus({ preventScroll: true });
  return true;
}

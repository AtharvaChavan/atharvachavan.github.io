import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function pauseScroll(paused: boolean) {
  if (paused) lenis?.stop();
  else lenis?.start();
}

/** Scrolls to a section and moves keyboard focus to it. */
export function goToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  history.pushState(null, "", `#${id}`);
  if (lenis) lenis.scrollTo(target);
  else target.scrollIntoView();
  target.focus({ preventScroll: true });
}

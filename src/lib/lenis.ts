import type Lenis from "lenis";

let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

/** Pause smooth scroll while an overlay is open. */
export const lockScroll = (locked: boolean) => {
  if (locked) instance?.stop();
  else instance?.start();
  document.documentElement.style.overflow = locked ? "hidden" : "";
};

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * Scroll so the section's top edge sits exactly at the viewport top. The nav
 * bar then covers only that section's own padding, never the previous one.
 */
export function scrollToHash(hash: string) {
  const el = hash === "#top" ? null : document.querySelector<HTMLElement>(hash);
  if (hash !== "#top" && !el) return;

  // A pinned section is measured from its spacer, which holds its real position.
  const spacer = el?.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
  const y = spacer ? spacer.getBoundingClientRect().top + window.scrollY : 0;

  lockScroll(false);
  if (instance) {
    instance.scrollTo(y, { duration: 1.5, easing: easeOutQuart, force: true });
  } else {
    window.scrollTo({ top: y, behavior: "smooth" });
  }
  history.replaceState(null, "", hash === "#top" ? location.pathname : hash);

  // Move keyboard focus to the target too, so Tab continues from there.
  const target = el ?? document.getElementById("main");
  if (target) {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
}

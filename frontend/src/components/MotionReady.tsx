"use client";

import { useEffect } from "react";

// Content is visible by default: the "hidden until scrolled in" styles only
// apply once <html> has the .motion-ready class, which is added here after
// the page has loaded its scripts. Anything already on screen at that moment
// is marked as revealed first (with its entrance animation skipped), so it
// never blinks out and back in. Slow phones therefore see the content
// straight away instead of blank sections while scripts load.
const HIDDEN_UNTIL_REVEALED = [
  [".home-main [data-reveal]", "is-revealed"],
  [".cxp-reveal", "is-in"],
  [".leadership-reveal", "is-in"],
  [".about-reveal", "is-in"],
] as const;

export default function MotionReady() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mark = () => {
      for (const [selector, revealed] of HIDDEN_UNTIL_REVEALED) {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          if (el.classList.contains(revealed)) return;
          const box = el.getBoundingClientRect();
          if (box.top < window.innerHeight && box.bottom > 0) el.classList.add(revealed, "reveal-instant");
        });
      }
      root.classList.add("motion-ready");
    };
    // Only the first load needs this: on later in-app page changes each
    // page's own scroll observer reveals its sections as before.
    mark();
  }, []);
  return null;
}

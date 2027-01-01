"use client";

import { useEffect } from "react";
import { desktopPageHeroImages, mobilePageHeroImages } from "@/lib/hero-images";

// The home page's first slide, so coming back to Home is instant too.
const HOME_FIRST_SLIDE = { desktop: "/hero/hospital.webp", mobile: "/mobilehero/hospitalmobile.webp" };

// Decoded images are kept here so the browser holds them in memory and can
// paint a banner the moment its page opens.
const kept: HTMLImageElement[] = [];
let started = false;

// After the first page has fully loaded and the browser is idle, download and
// decode every other page's banner photo (phone or desktop version, matching
// the screen), one at a time at low priority. Without this, a banner only
// starts downloading once its page opens, which shows as a short blank.
// Skipped for visitors on data saver or a very slow connection.
export default function HeroWarmup() {
  useEffect(() => {
    if (started) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "")) return;
    started = true;

    const phone = window.matchMedia("(max-width: 780px)").matches;
    const pageUrls = Object.keys(desktopPageHeroImages).map((page) => (phone ? mobilePageHeroImages[page] ?? desktopPageHeroImages[page] : desktopPageHeroImages[page]));
    const urls = [...new Set([...pageUrls, phone ? HOME_FIRST_SLIDE.mobile : HOME_FIRST_SLIDE.desktop])];

    let cancelled = false;
    const load = (i: number) => {
      if (cancelled || i >= urls.length) return;
      const img = new Image();
      img.decoding = "async";
      img.setAttribute("fetchpriority", "low");
      const next = () => load(i + 1);
      img.onload = () => { img.decode().catch(() => undefined).then(next); };
      img.onerror = next;
      img.src = urls[i];
      kept.push(img);
    };

    let idle = 0;
    const begin = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
      idle = w.requestIdleCallback ? w.requestIdleCallback(() => load(0), { timeout: 3000 }) : window.setTimeout(() => load(0), 1200);
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", begin);
      const w = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (w.cancelIdleCallback) w.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      started = false;
    };
  }, []);

  return null;
}

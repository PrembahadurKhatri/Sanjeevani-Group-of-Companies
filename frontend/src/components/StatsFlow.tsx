"use client";

import { type CSSProperties, type ReactNode, type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";

export type FlowItem = {
  value: ReactNode;
  label: string;
  tone: "green" | "blue" | "amber" | "red";
  icon: ReactNode;
  status?: boolean;
};

// The "at a glance" figures drawn as a chain of raised cards joined by curved
// lines. A glowing dot runs along the chain, lighting each card in turn.
// Desktop: a staggered row. Phones: a zigzag column.
export default function StatsFlow({ items, rootRef, label }: { items: FlowItem[]; rootRef: RefObject<HTMLDivElement>; label: string }) {
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const progress = useRef<(SVGPathElement | null)[]>([]);
  const dot = useRef<SVGGElement>(null);
  const trail = useRef<SVGGElement>(null);
  const [paths, setPaths] = useState<string[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [inView, setInView] = useState(false);
  const [entered, setEntered] = useState(false);

  // Connector curves, measured from the cards' laid-out boxes (transforms are
  // ignored, so the hover lift and entry motion never bend the lines).
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => {
      const vertical = window.matchMedia("(max-width: 780px)").matches;
      const boxes = cards.current.map((c) => (c ? { x: c.offsetLeft, y: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight } : null));
      const next: string[] = [];
      for (let i = 0; i < boxes.length - 1; i += 1) {
        const a = boxes[i];
        const b = boxes[i + 1];
        if (!a || !b) continue;
        if (vertical) {
          const ax = a.x + a.w * 0.5, ay = a.y + a.h, bx = b.x + b.w * 0.5, by = b.y;
          const dy = by - ay;
          next.push(`M ${ax} ${ay} C ${ax} ${ay + dy * 0.75}, ${bx} ${by - dy * 0.75}, ${bx} ${by}`);
        } else {
          const ax = a.x + a.w, ay = a.y + a.h * 0.5, bx = b.x, by = b.y + b.h * 0.5;
          const dx = bx - ax;
          next.push(`M ${ax} ${ay} C ${ax + dx * 0.6} ${ay}, ${bx - dx * 0.6} ${by}, ${bx} ${by}`);
        }
      }
      setPaths(next);
      setSize({ w: root.offsetWidth, h: root.offsetHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [rootRef, items.length]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) {
      setInView(true);
      setEntered(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) setEntered(true);
    }, { threshold: 0.25 });
    observer.observe(root);
    return () => observer.disconnect();
  }, [rootRef]);

  // The running dot. One loop: rest on a card, travel to the next, and so on;
  // after the last card the trail fades and it starts again.
  useEffect(() => {
    const segs = progress.current.slice(0, paths.length).filter(Boolean) as SVGPathElement[];
    if (!inView || segs.length === 0) return;
    const lengths = segs.map((p) => p.getTotalLength());
    segs.forEach((p, i) => { p.style.strokeDasharray = `${lengths[i]} ${lengths[i]}`; });
    const n = segs.length + 1;
    let active = -2;
    const light = (k: number) => {
      if (k === active) return;
      active = k;
      cards.current.forEach((c, i) => {
        c?.classList.toggle("is-active", i === k);
        c?.classList.toggle("is-passed", i < k);
      });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      segs.forEach((p) => { p.style.strokeDashoffset = "0"; });
      if (dot.current) dot.current.style.opacity = "0";
      light(n - 1);
      return;
    }

    const HOLD = 1000, SEG = 1150, END = 1900, FADE = 450;
    const cycle = HOLD * (n - 1) + SEG * (n - 1) + END;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      let rem = (now - start) % cycle;
      let at = n - 1, moving = -1, frac = 0;
      for (let i = 0; i < n - 1; i += 1) {
        if (rem < HOLD) { at = i; break; }
        rem -= HOLD;
        if (rem < SEG) { at = i; moving = i; frac = ease(rem / SEG); break; }
        rem -= SEG;
      }
      const ending = at === n - 1 && moving < 0;
      const fade = ending && rem > END - FADE ? 1 - (rem - (END - FADE)) / FADE : 1;

      segs.forEach((p, i) => {
        const filled = i < at || ending ? 1 : i === moving ? frac : 0;
        p.style.strokeDashoffset = String(lengths[i] * (1 - filled));
      });
      if (trail.current) trail.current.style.opacity = String(fade);

      const seg = moving >= 0 ? moving : Math.min(at, n - 2);
      const along = moving >= 0 ? frac : at === n - 1 ? 1 : 0;
      const point = segs[seg].getPointAtLength(lengths[seg] * along);
      if (dot.current) {
        dot.current.setAttribute("transform", `translate(${point.x} ${point.y})`);
        dot.current.style.opacity = String(fade);
      }
      light(moving >= 0 ? moving : at);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, paths]);

  return (
    <div ref={rootRef} className={`stats-flow${entered ? " is-in" : ""}`} aria-label={label}>
      <svg className="stats-flow-lines" width={size.w} height={size.h} viewBox={`0 0 ${size.w || 1} ${size.h || 1}`} aria-hidden="true">
        <defs>
          <radialGradient id="stats-flow-glow">
            <stop offset="0%" stopColor="var(--flow-accent)" stopOpacity=".45" />
            <stop offset="100%" stopColor="var(--flow-accent)" stopOpacity="0" />
          </radialGradient>
        </defs>
        {paths.map((d, i) => <path key={`base-${i}`} className="stats-flow-line" d={d} />)}
        <g ref={trail}>
          {paths.map((d, i) => (
            <path key={`run-${i}`} ref={(el) => { progress.current[i] = el; }} className="stats-flow-run" d={d} />
          ))}
        </g>
        <g ref={dot} className="stats-flow-dot">
          <circle r="34" fill="url(#stats-flow-glow)" />
          <circle r="7.5" className="stats-flow-dot-core" />
        </g>
      </svg>
      <ul className="stats-flow-list">
        {items.map((item, i) => (
          <li
            key={item.label}
            ref={(el) => { cards.current[i] = el; }}
            className="stats-flow-card"
            data-tone={item.tone}
            style={{ "--i": i } as CSSProperties}
          >
            <div className="stats-flow-head">
              <span className="stats-flow-icon" aria-hidden="true">{item.icon}</span>
              <span className="stats-flow-tag">
                {item.status && <span className="stats-flow-status" aria-hidden="true" />}
                {item.label}
              </span>
            </div>
            <strong className="stats-flow-value">{item.value}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const X = { 2: 4, 3: 12 };
const BEND = 14;

// A rail that runs beside the links and steps in for sub-headings.
function railPath(points) {
  return points.reduce((d, p, i) => {
    if (!i) return "M" + p.x + " " + p.top;
    const prev = points[i - 1];
    if (prev.x === p.x) return d;
    const y = p.top;
    return d + " L" + prev.x + " " + (y - BEND / 2) + " C" + prev.x + " " + y + " " + p.x + " " + y + " " + p.x + " " + (y + BEND / 2);
  }, "") + (points.length ? " L" + points.at(-1).x + " " + points.at(-1).mid : "");
}

// "On this page": follows the heading nearest the top of the viewport.
export default function Toc({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  const [points, setPoints] = useState([]);
  const list = useRef(null);
  const line = useRef(null);
  const [read, setRead] = useState(0);

  useEffect(() => {
    if (!items.length) return undefined;
    let frame = 0;
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    const update = () => {
      frame = 0;
      const line = 120;
      let cur = els[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top - line <= 0) cur = el.id;
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (bottom) cur = els[els.length - 1]?.id;
      setActive(cur);
    };
    const kick = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => { window.removeEventListener("scroll", kick); window.removeEventListener("resize", kick); cancelAnimationFrame(frame); };
  }, [items]);

  // Links can wrap, so the rail is drawn from their measured positions.
  useLayoutEffect(() => {
    const ul = list.current;
    if (!ul) return undefined;
    const measure = () => setPoints([...ul.querySelectorAll("a")].map((a, i) => ({ id: items[i].id, x: X[items[i].depth], top: a.offsetTop, mid: a.offsetTop + a.offsetHeight / 2 })));
    const watch = new ResizeObserver(measure);
    watch.observe(ul);
    return () => watch.disconnect();
  }, [items]);

  // How far along the rail the current heading sits, so the line and dot travel the bends together.
  useLayoutEffect(() => {
    const path = line.current;
    const at = points.find((p) => p.id === active);
    if (!path || !at) return;
    let low = 0;
    let high = path.getTotalLength();
    while (high - low > 0.5) {
      const half = (low + high) / 2;
      if (path.getPointAtLength(half).y < at.mid) low = half;
      else high = half;
    }
    setRead(high);
  }, [active, points]);

  // Keep the current link in view when the list scrolls.
  useEffect(() => {
    const a = list.current?.querySelector('a[data-id="' + CSS.escape(active || "") + '"]');
    const box = a?.closest(".dx-toc-scroll");
    if (!box) return;
    const top = a.offsetTop - box.scrollTop;
    if (top < 24 || top > box.clientHeight - 40) box.scrollTo({ top: a.offsetTop - box.clientHeight / 2, behavior: "smooth" });
  }, [active]);

  if (!items.length) return null;
  const d = railPath(points);
  return (
    <nav className="dx-toc" aria-label="On this page">
      <p className="dx-toc-title">On this page</p>
      <div className="dx-toc-scroll">
        <div className="dx-toc-body">
          {points.length > 0 && (
            <svg className="dx-toc-rail" width="18" height="100%" aria-hidden="true">
              <path ref={line} d={d} />
              <path className="is-read" d={d} style={{ strokeDasharray: read + "px 9999px" }} />
              <circle r="3" style={{ offsetPath: 'path("' + d + '")', offsetDistance: read + "px" }} />
            </svg>
          )}
          <ul ref={list}>
            {items.map((h) => (
              <li key={h.id} className={"is-d" + h.depth}>
                <a href={"#" + h.id} data-id={h.id} className={active === h.id ? "is-on" : undefined}>{h.text}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

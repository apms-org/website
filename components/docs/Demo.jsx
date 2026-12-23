"use client";

import { useEffect, useRef } from "react";

// A silent screen recording from public/docs. It plays while it is on screen, unless the reader pauses it or prefers reduced motion.
export default function Demo({ src, label, width = 1600, height = 900 }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let stopped = false;
    video.muted = true;
    const sync = () => {
      if (visible && !stopped && !still.matches) video.play().catch(() => {});
      else if (!visible) video.pause();
    };
    const onPause = () => { if (visible && !video.ended) stopped = true; };
    const onPlay = () => { stopped = false; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.4 });
    io.observe(video);
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    return () => {
      io.disconnect();
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
    };
  }, []);

  return (
    <div className="dx-demo">
      <video ref={ref} src={"/docs/" + src + ".mp4"} poster={"/docs/" + src + ".jpg"} width={width} height={height} aria-label={label} controls muted loop playsInline preload="none" loading="lazy" />
    </div>
  );
}

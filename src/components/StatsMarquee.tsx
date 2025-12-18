"use client";

import { useEffect, useRef } from "react";

const items = [
  { label: "Arranque", value: "0–10ms" },
  { label: "Tamaño EXE", value: "5–50 KB" },
  { label: "Memoria runtime", value: "0 MB" },
  { label: "GC Pausas", value: "0" },
  { label: "Determinismo", value: "100%" },
];

export default function StatsMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let x = 0;
    let raf = 0;
    const tick = () => {
      x -= 0.5;
      el.style.transform = `translateX(${x}px)`;
      if (Math.abs(x) > el.scrollWidth / 2) x = 0;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-black/40" suppressHydrationWarning>
      <div className="whitespace-nowrap py-3 flex gap-8 px-6" ref={ref} suppressHydrationWarning>
        {[...items, ...items].map((i, idx) => (
          <div key={idx} className="inline-flex items-center gap-3 text-sm">
            <span className="text-zinc-500 font-mono">{i.label}</span>
            <span className="px-2 py-0.5 rounded bg-green-500/10 border border-green-500/20 text-green-400 font-mono">
              {i.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

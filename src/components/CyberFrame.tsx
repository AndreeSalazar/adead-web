"use client";

import clsx from "clsx";
import { ReactNode } from "react";

interface CyberFrameProps {
  children: ReactNode;
  className?: string;
  title?: string;
  variant?: "default" | "success" | "warning" | "danger";
}

export default function CyberFrame({ children, className, title, variant = "default" }: CyberFrameProps) {
  const borderColor = 
    variant === "success" ? "border-green-500/50" :
    variant === "warning" ? "border-amber-500/50" :
    variant === "danger" ? "border-red-500/50" :
    "border-zinc-700";

  const cornerColor = 
    variant === "success" ? "bg-green-500" :
    variant === "warning" ? "bg-amber-500" :
    variant === "danger" ? "bg-red-500" :
    "bg-zinc-500";

  const glowColor = 
    variant === "success" ? "shadow-[0_0_20px_rgba(34,197,94,0.1)]" :
    variant === "warning" ? "shadow-[0_0_20px_rgba(245,158,11,0.1)]" :
    variant === "danger" ? "shadow-[0_0_20px_rgba(239,68,68,0.1)]" :
    "shadow-none";

  return (
    <div className={clsx("relative group", className)}>
      {/* Main Container */}
      <div className={clsx(
        "relative z-10 h-full overflow-hidden bg-black/40 backdrop-blur-md border",
        borderColor,
        glowColor,
        "transition-all duration-300 hover:bg-black/60 hover:border-opacity-100"
      )}>
        
        {/* Header/Title Bar (Optional) */}
        {title && (
          <div className="flex items-center gap-2 px-4 py-2 border-b border-white/5 bg-white/5">
            <div className={clsx("h-1.5 w-1.5 rounded-full animate-pulse", cornerColor)} />
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">{title}</span>
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {children}
        </div>

        {/* Corner Accents */}
        <div className={clsx("absolute top-0 left-0 h-2 w-2", cornerColor)} style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }} />
        <div className={clsx("absolute top-0 right-0 h-2 w-2", cornerColor)} style={{ clipPath: "polygon(0 0, 100% 100%, 100% 0)" }} />
        <div className={clsx("absolute bottom-0 left-0 h-2 w-2", cornerColor)} style={{ clipPath: "polygon(0 100%, 0 0, 100% 100%)" }} />
        <div className={clsx("absolute bottom-0 right-0 h-2 w-2", cornerColor)} style={{ clipPath: "polygon(100% 100%, 0 100%, 100% 0)" }} />

        {/* Scanline Effect (Subtle) */}
        <div className="pointer-events-none absolute inset-0 bg-[url('/scanline.png')] opacity-[0.03] z-20" />
      </div>

      {/* Background Glow (Hover) */}
      <div className={clsx(
        "absolute -inset-0.5 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-lg",
        variant === "success" ? "bg-green-500/20" :
        variant === "warning" ? "bg-amber-500/20" :
        variant === "danger" ? "bg-red-500/20" :
        "bg-zinc-500/20"
      )} />
    </div>
  );
}

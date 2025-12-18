"use client";

import Link from "next/link";
import ADeadGPU from "@/components/ADeadGPU";
import CyberFrame from "@/components/CyberFrame";
import StatsMarquee from "@/components/StatsMarquee";
import AsmTerminal from "@/components/AsmTerminal";
import Prism from "prismjs";
import { Copy, Mail } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import GPUDemoCube from "@/components/GPUDemoCube";

export default function GPUPage() {
  const [shareUrl, setShareUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    Prism.highlightAll();
  }, []);

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  const mailtoHref = useMemo(() => {
    const url = shareUrl || "";
    const subject = encodeURIComponent("ADead-GPU — Detalles");
    const body = encodeURIComponent(`Te comparto los detalles de ADead-GPU:\n\n${url}`);
    return `mailto:?subject=${subject}&body=${body}`;
  }, [shareUrl]);

  const onCopyLink = async () => {
    const url = shareUrl || window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      window.prompt("Copia este enlace:", url);
    }
  };

  return (
    <div className="min-h-screen text-white font-mono">
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden px-6 pt-24 text-center z-10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-black to-black" />
        <div className="mx-auto max-w-5xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="mx-auto mb-6 w-fit border border-amber-400/30 bg-amber-500/10 px-4 py-2 rounded-full text-xs uppercase tracking-widest text-amber-300 shadow-lg shadow-amber-500/20">
            Salazar-Interactive :: ADead-GPU
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 drop-shadow-2xl">
            Declarative GPU Language
          </h1>
          <p className="mx-auto max-w-3xl text-zinc-300 text-lg leading-relaxed">
            Envía comandos limpios y deterministas a la GPU. IR intermedio transparente, tecnologías SDF y shading adaptativo para rendimiento y calidad.
          </p>
          <div className="mt-8">
            <StatsMarquee />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 space-y-16 py-16">
        <CyberFrame title="Enviar al usuario" className="bg-black/60">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-zinc-300">
              Comparte esta página con todos los detalles de GPU.
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onCopyLink}
                className="group flex items-center justify-center gap-2 rounded border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-amber-200 hover:bg-amber-400 hover:text-black"
              >
                {copied ? "Enlace copiado" : "Copiar enlace"} <Copy className="h-4 w-4" />
              </button>
              <a
                href={mailtoHref}
                className="group flex items-center justify-center gap-2 rounded border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-widest text-zinc-200 hover:bg-white/10"
              >
                Enviar por email <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </CyberFrame>

        <ADeadGPU />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <CyberFrame title="Terminal en Vivo" className="bg-black">
            <AsmTerminal />
          </CyberFrame>
          <CyberFrame title="Código .gpu (concepto)" className="bg-black/50">
            <pre className="language-clike bg-transparent p-0 m-0 text-sm" suppressHydrationWarning>
              <code suppressHydrationWarning>{`// Submisión determinista
shader rt_sdf {
  raytrace = SDF_GI;
  sample_rate = fixed(1x1);
}

kernel isr_adaptive(frame) {
  for tile in tiles(frame, 8x8) {
    if importance(tile) < 0.3 {
      shading_rate(tile) = 8x8;
    } else {
      shading_rate(tile) = 1x1;
    }
  }
}`}</code>
            </pre>
          </CyberFrame>
        </div>



        <div className="flex items-center justify-between border-t border-white/10 pt-8">
          <Link href="/" className="text-green-400 hover:text-green-300">Volver al Inicio</Link>
          <Link href="/cpu" className="text-amber-300 hover:text-amber-200">Ver ADead-CPU</Link>
        </div>
      </div>
    </div>
  );
}

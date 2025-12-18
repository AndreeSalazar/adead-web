"use client";

import Link from "next/link";
import ADeadCPU from "@/components/ADeadCPU";
import LanguageStatus from "@/components/LanguageStatus";
import CyberFrame from "@/components/CyberFrame";
import PipelineVisualizer from "@/components/PipelineVisualizer";
import CodeFlowSection from "@/components/CodeFlowSection";
import StackComparison from "@/components/StackComparison";
import ComponentBreakdown from "@/components/ComponentBreakdown";
import AsmTerminal from "@/components/AsmTerminal";
import CTASection from "@/components/CTASection";
import StatsMarquee from "@/components/StatsMarquee";
import { Copy, Mail } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export default function CPUPage() {
  const [shareUrl, setShareUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  const mailtoHref = useMemo(() => {
    const url = shareUrl || "";
    const subject = encodeURIComponent("ADead-CPU — Detalles");
    const body = encodeURIComponent(`Te comparto los detalles de ADead-CPU:\n\n${url}`);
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
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-900/20 via-black to-black" />
        <div className="mx-auto max-w-5xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="mx-auto mb-6 w-fit border border-green-500/30 bg-green-500/10 px-4 py-2 text-xs uppercase tracking-widest text-green-300">
            Salazar-Interactive :: ADead-CPU
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-teal-400">
            Pure ASM Generation
          </h1>
          <p className="mx-auto max-w-3xl text-zinc-300">
            Generación directa de ASM x86_64 limpio y determinista. Sin runtime, sin garbage collector, solo código nativo puro.
          </p>
          <div className="mt-8">
            <StatsMarquee />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 space-y-16 py-16">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-green-400 hover:text-green-300 flex items-center gap-2">
            ← Volver al Inicio
          </Link>
          <Link href="/gpu" className="text-amber-300 hover:text-amber-200 flex items-center gap-2">
            Ver ADead-GPU →
          </Link>
        </div>

        <CyberFrame title="Enviar al usuario" className="bg-black/60">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-zinc-300">
              Comparte esta página con todos los detalles de CPU.
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onCopyLink}
                className="group flex items-center justify-center gap-2 rounded border border-green-500/40 bg-green-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-300 hover:bg-green-500 hover:text-black"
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

        {/* Estado del lenguaje */}
        <LanguageStatus />

        {/* Objetivo CPU específica */}
        <ADeadCPU />

        {/* Arquitectura/pipeline */}
        <CyberFrame title="Pipeline de Compilación" className="bg-black/80">
          <PipelineVisualizer />
        </CyberFrame>

        {/* Flujo detallado de código */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Flujo Detallado hacia ASM</h2>
          <CodeFlowSection />
        </div>

        {/* Stack overview */}
        <div className="grid gap-12">
          <CyberFrame title="Stack Overview">
            <StackComparison />
          </CyberFrame>
          <ComponentBreakdown />
        </div>

        {/* ASM showcase */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <CyberFrame title="Terminal en Vivo" className="bg-black">
            <AsmTerminal />
          </CyberFrame>
          <CyberFrame title="Ventajas del ASM Puro" className="bg-black/60">
            <ul className="space-y-2 text-sm text-zinc-300">
              <li>• Binarios mínimos (KB) y arranque instantáneo</li>
              <li>• Sin runtime, sin GC, determinismo total</li>
              <li>• Control de memoria explícito y contratos de error</li>
              <li>• Transparencia end-to-end del pipeline</li>
            </ul>
          </CyberFrame>
        </div>

        {/* CTA */}
        <CTASection />
      </div>
    </div>
  );
}

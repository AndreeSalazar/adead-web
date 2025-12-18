"use client";

import { Terminal, Cpu, ShieldCheck, Zap, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import PipelineVisualizer from "@/components/PipelineVisualizer";
import AsmTerminal from "@/components/AsmTerminal";
import StackComparison from "@/components/StackComparison";
import ComponentBreakdown from "@/components/ComponentBreakdown";
import AsmBackground from "@/components/AsmBackground";
import CyberFrame from "@/components/CyberFrame";
import GeneratorComparison from "@/components/GeneratorComparison";
import dynamic from "next/dynamic";
const CodeFlowSection = dynamic(() => import("@/components/CodeFlowSection"), { ssr: false });
import PhilosophySection from "@/components/PhilosophySection";
import LanguageStatus from "@/components/LanguageStatus";
import RoadmapSection from "@/components/RoadmapSection";
import QuickstartSection from "@/components/QuickstartSection";
import DocsSection from "@/components/DocsSection";
import ValueProps from "@/components/ValueProps";
import StatsMarquee from "@/components/StatsMarquee";
import CTASection from "@/components/CTASection";
import BrandIntro from "@/components/BrandIntro";
import ADeadCPU from "@/components/ADeadCPU";
import ADeadGPU from "@/components/ADeadGPU";

export default function Home() {
  return (
    <div className="min-h-screen text-white relative font-mono">
      <AsmBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2 font-mono text-xl font-bold tracking-tighter text-green-500">
            <Terminal className="h-6 w-6" />
            <span>ADead_v1.0</span>
          </div>
          <div className="hidden items-center gap-6 text-[10px] font-medium uppercase tracking-widest lg:flex">
            <Link href="#status" className="hover:text-green-400 transition-colors">Estado</Link>
            <Link href="#roadmap" className="hover:text-green-400 transition-colors">Roadmap</Link>
            <Link href="#start" className="hover:text-green-400 transition-colors">Empezar</Link>
            <Link href="#docs" className="hover:text-green-400 transition-colors">Docs</Link>
            <Link href="/cpu" className="hover:text-green-400 transition-colors">CPU</Link>
            <Link href="/gpu" className="hover:text-green-400 transition-colors">GPU</Link>
            <Link href="https://github.com" target="_blank" className="border border-green-500/50 bg-green-500/10 px-4 py-1.5 text-green-400 hover:bg-green-500 hover:text-black transition-all">
              GitHub
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center z-10">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 max-w-6xl relative z-10">
          <div className="mx-auto mb-8 flex w-fit items-center gap-3 border border-fuchsia-500/30 bg-gradient-to-r from-fuchsia-500/10 to-emerald-500/10 px-6 py-3 text-xs font-mono uppercase tracking-widest text-zinc-200 backdrop-blur-xl rounded-full shadow-lg shadow-fuchsia-500/20">
            <span className="flex h-2.5 w-2.5 rounded-full bg-fuchsia-500 animate-pulse shadow-[0_0_15px_#d946ef]" />
            <span className="font-bold">Salazar-Interactive :: ADead</span>
          </div>
          
          <h1 className="mx-auto max-w-6xl text-7xl sm:text-9xl md:leading-[0.85] font-black tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-violet-300 via-teal-300 to-emerald-400 drop-shadow-2xl">
            ADead — ASM Dead
          </h1>
          <div className="mx-auto mb-6 w-48 h-1 bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-emerald-500 rounded-full shadow-lg shadow-fuchsia-500/50" />
          
          <p className="mx-auto mt-8 max-w-4xl text-xl sm:text-2xl font-mono leading-relaxed text-zinc-200">
            <span className="font-bold text-white">Broma seria, misión real:</span> nadie mira el ASM por miedo. ADead lo democratiza con un pipeline transparente y binarios nativos deterministas.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-base text-zinc-400 font-mono">
            Desarrollado por <span className="text-fuchsia-400 font-bold">Salazar-Interactive</span> — Eddi Andreé Salazar Matos
          </p>

          <div className="mt-16 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-6">
            <Link
              href="/cpu"
              className="group relative flex h-16 w-full sm:w-auto items-center justify-center gap-3 overflow-hidden rounded-xl border-2 border-green-500/50 bg-gradient-to-br from-green-500/20 to-emerald-500/20 px-12 text-base font-black uppercase tracking-widest text-green-300 shadow-xl shadow-green-500/20 transition-all hover:scale-105 hover:border-green-400 hover:shadow-2xl hover:shadow-green-500/40"
            >
              <span className="relative z-10 flex items-center gap-3">
                Ver CPU <Cpu className="h-5 w-5" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-0 z-10 flex items-center justify-center gap-3 font-black text-black opacity-0 transition-opacity group-hover:opacity-100">
                Ver CPU <Cpu className="h-5 w-5" />
              </span>
            </Link>
            <Link
              href="/gpu"
              className="group relative flex h-16 w-full sm:w-auto items-center justify-center gap-3 overflow-hidden rounded-xl border-2 border-amber-400/50 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 px-12 text-base font-black uppercase tracking-widest text-amber-200 shadow-xl shadow-amber-500/20 transition-all hover:scale-105 hover:border-amber-300 hover:shadow-2xl hover:shadow-amber-500/40"
            >
              <span className="relative z-10 flex items-center gap-3">
                Ver GPU <Zap className="h-5 w-5" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-yellow-400 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-0 z-10 flex items-center justify-center gap-3 font-black text-black opacity-0 transition-opacity group-hover:opacity-100">
                Ver GPU <Zap className="h-5 w-5" />
              </span>
            </Link>
            <Link 
              href="https://github.com/AndreeSalazar/ASM-en-ADEAD-NASM.git"
              target="_blank"
              className="group relative flex h-16 w-full sm:w-auto items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-br from-zinc-100 to-white px-12 text-base font-black uppercase tracking-widest text-black shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
            >
              <span className="relative z-10 flex items-center gap-3">
                GitHub <Terminal className="h-5 w-5" />
              </span>
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-fuchsia-500 to-emerald-500 transition-transform duration-500 group-hover:translate-x-0" />
              <span className="absolute inset-0 z-10 flex items-center justify-center gap-3 font-black text-white opacity-0 transition-opacity group-hover:opacity-100">
                GitHub <Terminal className="h-5 w-5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl space-y-12">
          <BrandIntro />
          <div className="grid lg:grid-cols-2 gap-16">
            <ADeadCPU />
            <ADeadGPU />
          </div>
        </div>
      </section>

      {/* Language Status Section */}
      <section id="status" className="py-32 px-6 relative z-10 border-t border-white/5 bg-zinc-950/80">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <StatsMarquee />
          </div>
          <LanguageStatus />
          <div className="mt-12">
            <CTASection />
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="py-32 px-6 relative z-10 border-t border-white/5">
        <div className="mx-auto max-w-7xl">
          <RoadmapSection />
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-32 px-6 relative z-10 border-t border-white/5 bg-zinc-950/30">
        <div className="mx-auto max-w-7xl">
          <PhilosophySection />
          <div className="mt-12">
            <ValueProps />
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-32 px-6 relative z-10 border-t border-white/5">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 flex items-end justify-between border-b border-white/10 pb-6">
            <div>
              <h2 className="text-4xl font-bold tracking-tighter text-white mb-2">PIPELINE_DE_COMPILACIÓN</h2>
              <p className="font-mono text-sm text-green-500/80">/// TRACEANDO RUTA DE EJECUCIÓN</p>
            </div>
            <div className="hidden md:block font-mono text-xs text-zinc-600 text-right">
              STATUS: OPTIMIZED<br/>
              LATENCY: 0.0ms
            </div>
          </div>
          
          <CyberFrame title="System Architecture View" className="bg-black/80 mb-24">
             <PipelineVisualizer />
          </CyberFrame>

          <div className="grid gap-16">
             <div className="space-y-8">
               <h3 className="text-2xl font-bold font-mono text-white border-l-4 border-green-500 pl-4">
                 Flujo Detallado: De ADead a ASM
               </h3>
               <CodeFlowSection />
             </div>
          </div>
        </div>
      </section>

      {/* Stack Detail Section */}
      <section id="stack" className="py-32 px-6 relative z-10 bg-black/50">
        <div className="mx-auto max-w-7xl">
           <div className="mb-20 flex items-end justify-between border-b border-white/10 pb-6">
            <div>
              <h2 className="text-4xl font-bold tracking-tighter text-white mb-2">STACK_TECNOLÓGICO</h2>
              <p className="font-mono text-sm text-blue-500/80">/// ANÁLISIS DE COMPONENTES</p>
            </div>
          </div>

          <div className="space-y-24">
            <div className="grid gap-12">
               <CyberFrame title="Stack Overview" variant="default">
                  <StackComparison />
               </CyberFrame>
               
               <GeneratorComparison />
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-8 font-mono text-zinc-400 flex items-center gap-3">
                  <span className="text-green-500">{">"}</span> MODULE_BREAKDOWN
              </h3>
              <ComponentBreakdown />
            </div>
          </div>
        </div>
      </section>

      {/* Quickstart Section */}
      <section id="start" className="py-32 px-6 relative z-10 border-t border-white/5 bg-zinc-900/30">
        <div className="mx-auto max-w-7xl">
           <h2 className="mb-16 text-center text-4xl font-bold tracking-tighter">
             QUICKSTART_GUIDE
           </h2>
           <QuickstartSection />
        </div>
      </section>

      {/* Docs Section */}
      <section id="docs" className="py-32 px-6 relative z-10 border-t border-white/5">
        <div className="mx-auto max-w-7xl">
           <h2 className="mb-16 text-center text-4xl font-bold tracking-tighter">
             DOCUMENTACIÓN_OFICIAL
           </h2>
           <DocsSection />
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-32 px-6 relative z-10 border-t border-white/5 bg-zinc-950/50">
        <div className="mx-auto max-w-7xl">
           <div className="grid md:grid-cols-2 gap-16">
             <div className="space-y-12">
               <div>
                 <h2 className="text-4xl font-bold tracking-tighter text-white mb-6">VENTAJAS_HÍBRIDAS</h2>
                 <p className="text-xl text-zinc-400 font-mono leading-relaxed border-l-2 border-green-500 pl-6">
                   Combinando la seguridad de Rust, la optimización de GCC y la precisión quirúrgica de NASM.
                 </p>
               </div>
               
               <div className="space-y-6">
                 <CyberFrame variant="success" className="bg-black/60">
                   <div className="flex gap-6">
                     <ShieldCheck className="h-8 w-8 text-green-500 shrink-0" />
                     <div>
                       <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wider">Determinismo Absoluto</h4>
                       <p className="text-zinc-400 text-sm leading-relaxed">
                         Sin cajas negras. El mismo código fuente produce el mismo binario, byte a byte. Garantizado.
                       </p>
                     </div>
                   </div>
                 </CyberFrame>

                 <CyberFrame variant="default" className="bg-black/60">
                   <div className="flex gap-6">
                     <Cpu className="h-8 w-8 text-blue-500 shrink-0" />
                     <div>
                       <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wider">Zero Overhead</h4>
                       <p className="text-zinc-400 text-sm leading-relaxed">
                         Limpieza agresiva de metadatos innecesarios. Solo queda lo que tu código necesita para correr.
                       </p>
                     </div>
                   </div>
                 </CyberFrame>
               </div>
             </div>

             <CyberFrame title="System Capabilities" className="h-fit">
               <ul className="space-y-4">
                 {[
                   "Generación NASM Directa",
                   "ASM Virgen y Puro",
                   "Windows x64 ABI Compliant",
                   "Dead Code Elimination",
                   "Ownership System (&ref, &mut)",
                   "Arrays & Strings Nativos",
                   "OOP (Structs/Classes)",
                   "Module System"
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-4 text-sm text-zinc-300 font-mono border-b border-zinc-800 pb-3 last:border-0">
                     <span className="text-green-500 font-bold">0{i+1}</span>
                     {item}
                     <CheckCircle2 className="ml-auto h-4 w-4 text-green-500/50" />
                   </li>
                 ))}
               </ul>
             </CyberFrame>
           </div>
        </div>
      </section>

      {/* ASM Showcase Section */}
      <section className="py-32 px-6 relative overflow-hidden z-10 border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900/10 via-black to-black -z-10" />
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="mb-8">
              <h2 className="text-4xl font-bold tracking-tighter text-white mb-2">ASM_EXPUESTO</h2>
              <p className="font-mono text-sm text-green-500/80">/// RAW ACCESS GRANTED</p>
            </div>
            
            <p className="text-lg text-zinc-400 mb-12 font-mono">
              ADead no oculta la complejidad. Te da las herramientas para dominarla.
            </p>

            <div className="grid gap-4">
               <CyberFrame variant="default" className="hover:border-green-500/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <Cpu className="text-green-500" />
                    <span className="font-mono font-bold">Instrucciones Nativas x86_64</span>
                  </div>
               </CyberFrame>
               <CyberFrame variant="default" className="hover:border-green-500/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <Terminal className="text-green-500" />
                    <span className="font-mono font-bold">Depuración a Nivel de Registro</span>
                  </div>
               </CyberFrame>
            </div>
          </div>
          
          <div className="relative">
             <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-none blur-2xl" />
             <CyberFrame title="LIVE_TERMINAL_FEED" className="bg-black">
                <AsmTerminal />
             </CyberFrame>
          </div>
        </div>
      </section>

      {/* Tech Stack Footer */}
      <footer className="border-t border-white/10 bg-black/95 py-16 text-zinc-400 relative z-10 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 text-green-500 font-mono font-bold tracking-widest">
              <Terminal className="h-5 w-5" />
              ADead
            </div>
            <a href="https://github.com/AndreeSalazar/ASM-en-ADEAD-NASM.git" target="_blank" className="rounded bg-green-600 px-4 py-2 text-black text-xs font-bold uppercase tracking-widest hover:bg-green-500">
              Repositorio Oficial
            </a>
          </div>
          <div className="grid md:grid-cols-4 gap-12 border-b border-white/5 pb-12">
            <div>
              <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-xs">Autor</h4>
              <p className="text-sm">Eddi Andreé Salazar Matos</p>
              <p className="text-xs text-zinc-500 mt-1">Salazar Interactive</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-xs">Proyecto</h4>
              <p className="text-sm">ASM puro y determinista</p>
              <p className="text-xs text-zinc-500 mt-1">Pipeline dual: NASM directo y C++ fallback</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-xs">Licencia</h4>
              <p className="text-sm">MIT</p>
              <p className="text-xs text-zinc-500 mt-1">Open Source</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-xs">Tecnologías</h4>
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="rounded bg-white/5 px-2 py-1">React 19</span>
                <span className="rounded bg-white/5 px-2 py-1">Next.js 16</span>
                <span className="rounded bg-white/5 px-2 py-1">Bun</span>
                <span className="rounded bg-white/5 px-2 py-1">Tailwind v4</span>
              </div>
            </div>
          </div>
          <div className="pt-8 text-center text-[11px] tracking-widest text-zinc-600">
            &copy; {new Date().getFullYear()} ADead Project. Hecho con ❤️ por Eddi Andreé Salazar Matos.
          </div>
        </div>
      </footer>
    </div>
  );
}

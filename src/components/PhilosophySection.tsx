"use client";

import { AlertTriangle, Server, Database, Clock, HardDrive, Cpu, Zap } from "lucide-react";
import CyberFrame from "./CyberFrame";

export default function PhilosophySection() {
  return (
    <div className="space-y-16">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight text-white mb-6">
          Filosofía: <span className="text-red-500">Rompiendo con los Runtimes Clásicos</span>
        </h2>
        <p className="text-lg text-zinc-400 font-mono">
          La promesa: Sintaxis fácil estilo Python → ASM puro → CPU directo, <strong className="text-white">sin runtime bloat</strong>.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Traditional Runtime */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-red-400 font-mono border-b border-red-500/20 pb-2">
            ⚠️ El Problema Actual (Python, Java, etc.)
          </h3>
          
          <div className="relative pl-8 border-l-2 border-dashed border-zinc-800 space-y-8">
            <div className="relative">
              <div className="absolute -left-[41px] top-0 h-5 w-5 rounded-full bg-zinc-800 border-4 border-black" />
              <div className="bg-zinc-900/50 p-4 rounded border border-zinc-800">
                <h4 className="font-bold text-white mb-1">Tu Código</h4>
                <p className="text-xs text-zinc-500">Alto nivel, fácil de escribir</p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] top-8 h-5 w-5 rounded-full bg-red-500/20 border-4 border-black animate-pulse" />
              <CyberFrame variant="danger" title="HEAVY RUNTIME" className="bg-red-950/5">
                <ul className="space-y-2 text-sm text-red-300">
                  <li className="flex items-center gap-2"><AlertTriangle className="h-4 w-4" /> Intérprete (Lento)</li>
                  <li className="flex items-center gap-2"><Database className="h-4 w-4" /> Garbage Collector (Pausas)</li>
                  <li className="flex items-center gap-2"><Server className="h-4 w-4" /> Dependencias Externas</li>
                  <li className="flex items-center gap-2"><Clock className="h-4 w-4" /> Arranque Lento (100ms+)</li>
                </ul>
              </CyberFrame>
            </div>
          </div>
        </div>

        {/* ADead Approach */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-green-400 font-mono border-b border-green-500/20 pb-2">
            ✅ La Solución ADead
          </h3>

          <div className="relative pl-8 border-l-2 border-green-500 space-y-8">
            <div className="relative">
              <div className="absolute -left-[41px] top-0 h-5 w-5 rounded-full bg-green-500 border-4 border-black shadow-[0_0_10px_#22c55e]" />
              <div className="bg-zinc-900/50 p-4 rounded border border-green-500/30">
                <h4 className="font-bold text-white mb-1">Tu Código (ADead)</h4>
                <p className="text-xs text-zinc-500">Sintaxis amigable, tipado estático</p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] top-8 h-5 w-5 rounded-full bg-green-500 border-4 border-black" />
              <CyberFrame variant="success" title="DIRECT TO METAL" className="bg-green-950/5">
                <ul className="space-y-2 text-sm text-green-300">
                  <li className="flex items-center gap-2"><Cpu className="h-4 w-4" /> Ejecución Nativa Directa</li>
                  <li className="flex items-center gap-2"><HardDrive className="h-4 w-4" /> Sin Dependencias (Standalone)</li>
                  <li className="flex items-center gap-2"><Zap className="h-4 w-4 text-yellow-400" /> Arranque Instantáneo (0ms)</li>
                  <li className="flex items-center gap-2"><Database className="h-4 w-4" /> Gestión de Memoria Determinista</li>
                </ul>
              </CyberFrame>
            </div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Overhead", val: "Masivo (100MB+)", adead: "Cero", bad: true },
          { label: "Garbage Collector", val: "Sí (Pausas)", adead: "No (RAII)", bad: true },
          { label: "Arranque", val: "Lento", adead: "Instantáneo", bad: true },
          { label: "Determinismo", val: "No", adead: "Sí", bad: true },
        ].map((item, i) => (
          <div key={i} className="bg-zinc-900/50 p-4 rounded border border-zinc-800 flex flex-col items-center text-center">
            <span className="text-xs text-zinc-500 uppercase tracking-widest mb-2">{item.label}</span>
            <div className="text-red-400 text-sm line-through mb-1 opacity-60">{item.val}</div>
            <div className="text-green-400 font-bold text-lg">{item.adead}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

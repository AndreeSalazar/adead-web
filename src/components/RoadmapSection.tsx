"use client";

import { Check, CheckCircle2, Clock, Hourglass } from "lucide-react";
import CyberFrame from "./CyberFrame";

export default function RoadmapSection() {
  return (
    <div className="space-y-16">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight text-white mb-6">
          Roadmap: <span className="text-green-500">Hacia Python Style TOTAL</span>
        </h2>
        <p className="text-lg text-zinc-400 font-mono">
          Estado Actual: <span className="text-white font-bold">Fases 1 y 2 COMPLETADAS</span> (50%).
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <CyberFrame title="FASE 1: ARRAYS" variant="success" className="bg-green-950/10">
           <div className="flex items-center gap-2 mb-4 text-green-400 font-bold font-mono">
             <CheckCircle2 className="h-5 w-5" /> COMPLETADO
           </div>
           <ul className="space-y-2 text-sm text-zinc-300 font-mono">
             <li>• Arrays Completos (100%)</li>
             <li>• 10/10 Métodos NASM</li>
             <li>• Ownership Explícito</li>
             <li>• ABI Compliance</li>
           </ul>
        </CyberFrame>

        <CyberFrame title="FASE 2: STRINGS" variant="success" className="bg-green-950/10">
           <div className="flex items-center gap-2 mb-4 text-green-400 font-bold font-mono">
             <CheckCircle2 className="h-5 w-5" /> COMPLETADO
           </div>
           <ul className="space-y-2 text-sm text-zinc-300 font-mono">
             <li>• Strings Dinámicos</li>
             <li>• Concatenación NASM</li>
             <li>• Slicing [0:4]</li>
             <li>• Métodos (upper/lower)</li>
           </ul>
        </CyberFrame>

        <CyberFrame title="FASE 3: FUNCIONES" variant="warning" className="bg-amber-950/10">
           <div className="flex items-center gap-2 mb-4 text-amber-400 font-bold font-mono">
             <Hourglass className="h-5 w-5 animate-pulse" /> EN PROGRESO
           </div>
           <ul className="space-y-2 text-sm text-zinc-300 font-mono">
             <li>• Stack Frames (40%)</li>
             <li>• Múltiples Params {">"} 4</li>
             <li>• Recursión Profunda</li>
             <li>• Return Values Complejos</li>
           </ul>
        </CyberFrame>

        <CyberFrame title="FASE 4: MÓDULOS" className="bg-zinc-900/30">
           <div className="flex items-center gap-2 mb-4 text-zinc-500 font-bold font-mono">
             <Clock className="h-5 w-5" /> PENDIENTE
           </div>
           <ul className="space-y-2 text-sm text-zinc-500 font-mono">
             <li>• Generación Inline</li>
             <li>• Linking de Módulos</li>
             <li>• Namespaces</li>
             <li>• Imports Relativos</li>
           </ul>
        </CyberFrame>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="space-y-4">
           <h3 className="text-red-400 font-bold font-mono border-b border-red-500/20 pb-2">🔴 CRÍTICOS (P1)</h3>
           <ul className="space-y-2 text-sm font-mono text-zinc-400">
             <li className="flex items-center gap-2"><Check className="text-green-500 h-4 w-4" /> Strings Avanzados</li>
             <li className="flex items-center gap-2"><Hourglass className="text-amber-500 h-4 w-4" /> Funciones Avanzadas</li>
             <li className="flex items-center gap-2"><Hourglass className="text-amber-500 h-4 w-4" /> Sistema de Módulos</li>
           </ul>
        </div>
        <div className="space-y-4">
           <h3 className="text-orange-400 font-bold font-mono border-b border-orange-500/20 pb-2">🟠 ESENCIALES (P2)</h3>
           <ul className="space-y-2 text-sm font-mono text-zinc-400">
             <li className="flex items-center gap-2"><Clock className="text-zinc-600 h-4 w-4" /> Tipos Explícitos</li>
             <li className="flex items-center gap-2"><Clock className="text-zinc-600 h-4 w-4" /> Loops Avanzados</li>
             <li className="flex items-center gap-2"><Clock className="text-zinc-600 h-4 w-4" /> Operadores Lógicos</li>
             <li className="flex items-center gap-2"><Clock className="text-zinc-600 h-4 w-4" /> Manejo de Errores</li>
           </ul>
        </div>
        <div className="space-y-4">
           <h3 className="text-yellow-400 font-bold font-mono border-b border-yellow-500/20 pb-2">🟡 PROFESIONALES (P3)</h3>
           <ul className="space-y-2 text-sm font-mono text-zinc-400">
             <li className="flex items-center gap-2"><Clock className="text-zinc-600 h-4 w-4" /> Structs/Clases</li>
             <li className="flex items-center gap-2"><Clock className="text-zinc-600 h-4 w-4" /> Librería Std Mínima</li>
             <li className="flex items-center gap-2"><Clock className="text-zinc-600 h-4 w-4" /> Floats / Bool</li>
             <li className="flex items-center gap-2"><Clock className="text-zinc-600 h-4 w-4" /> Pattern Matching</li>
           </ul>
        </div>
      </div>
    </div>
  );
}

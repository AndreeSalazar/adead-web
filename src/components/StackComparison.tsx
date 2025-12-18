"use client";

import { Check, X, AlertTriangle, ArrowRight } from "lucide-react";
import clsx from "clsx";

const stackData = [
  { component: "Parser", nasm: "✅ Chumsky", cpp: "✅ Chumsky", desc: "Parser combinador en Rust" },
  { component: "Generator", nasm: "✅ NASM directo", cpp: "✅ C++ Generator", desc: "Genera código objetivo" },
  { component: "Compilador", nasm: "❌ No necesario", cpp: "⚠️ GCC++/Clang++", desc: "Solo para C++" },
  { component: "Cleaner", nasm: "❌ No necesario", cpp: "✅ Rust Cleaner", desc: "Limpia ASM de GCC" },
  { component: "Ensamblador", nasm: "✅ NASM", cpp: "✅ NASM/GAS", desc: "Genera .obj" },
  { component: "Linker", nasm: "✅ Zig/GCC/Clang", cpp: "✅ Zig/GCC/Clang", desc: "Genera .exe" },
];

export default function StackComparison() {
  return (
    <div className="w-full max-w-5xl mx-auto overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 shadow-2xl backdrop-blur-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-zinc-400">
          <thead className="bg-zinc-950/80 text-xs uppercase text-zinc-200">
            <tr>
              <th className="px-6 py-4 font-semibold tracking-wider">Componente</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-green-400">Pipeline NASM</th>
              <th className="px-6 py-4 font-semibold tracking-wider text-amber-400">Pipeline C++</th>
              <th className="px-6 py-4 font-semibold tracking-wider">Descripción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {stackData.map((row, index) => (
              <tr 
                key={index} 
                className={clsx(
                  "transition-colors hover:bg-zinc-800/30",
                  index % 2 === 0 ? "bg-transparent" : "bg-zinc-900/30"
                )}
              >
                <td className="px-6 py-4 font-medium text-zinc-200">{row.component}</td>
                <td className="px-6 py-4">
                  <span className={clsx(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
                    row.nasm.includes("✅") ? "bg-green-500/10 text-green-400 border border-green-500/20" : 
                    row.nasm.includes("❌") ? "bg-zinc-800/50 text-zinc-500 border border-zinc-700" :
                    "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  )}>
                    {row.nasm}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={clsx(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
                    row.cpp.includes("✅") ? "bg-green-500/10 text-green-400 border border-green-500/20" : 
                    row.cpp.includes("❌") ? "bg-zinc-800/50 text-zinc-500 border border-zinc-700" :
                    "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  )}>
                    {row.cpp}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-500">{row.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="border-t border-zinc-800 bg-zinc-950/50 px-6 py-4">
        <div className="flex items-center gap-3 text-sm font-medium text-green-400">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/10 border border-green-500/20">
            <Check className="h-3.5 w-3.5" />
          </div>
          Estado: LENGUAJE COMPLETO - Verificado con ejemplos reales
        </div>
      </div>
    </div>
  );
}

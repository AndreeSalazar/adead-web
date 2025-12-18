"use client";

import { Check, Terminal, Cpu, Box, Type } from "lucide-react";
import CyberFrame from "./CyberFrame";
import { useEffect } from "react";
import Prism from "prismjs";

export default function LanguageStatus() {
  useEffect(() => {
    Prism.highlightAll();
  }, []);

  return (
    <div className="space-y-16">
      {/* Header Status */}
      <div className="text-center">
        <div className="inline-flex items-center gap-3 bg-green-500/10 border border-green-500/30 px-6 py-2 rounded-full mb-6">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="text-green-400 font-mono font-bold tracking-wider">ESTADO: LENGUAJE COMPLETO</span>
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Core Funcional & Verificado</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto font-mono text-sm">
          ADead ya no es solo un concepto. Es un compilador funcional que genera binarios nativos optimizados.
        </p>
      </div>

      {/* Core Features Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        <CyberFrame title="ARRAYS COMPLETOS (NASM DIRECTO)" variant="success" className="bg-green-950/10">
          <div className="flex items-center gap-3 mb-4 text-green-400">
            <Box className="h-6 w-6" />
            <h3 className="font-bold font-mono">10/10 Métodos Implementados</h3>
          </div>
          <ul className="grid grid-cols-2 gap-2 text-sm text-zinc-300 font-mono">
            {["append(x)", "pop()", "insert(i,x)", "remove(x)", "index(x)", "count(x)", "sort()", "reverse()", "len()", "array_free()"].map((m) => (
              <li key={m} className="flex items-center gap-2">
                <Check className="h-3 w-3 text-green-500" /> {m}
              </li>
            ))}
          </ul>
        </CyberFrame>

        <CyberFrame title="STRINGS AVANZADOS (NASM DIRECTO)" variant="success" className="bg-green-950/10">
          <div className="flex items-center gap-3 mb-4 text-green-400">
            <Type className="h-6 w-6" />
            <h3 className="font-bold font-mono">Manipulación Nativa</h3>
          </div>
          <ul className="grid grid-cols-2 gap-2 text-sm text-zinc-300 font-mono">
            {["Dinámicos", "Concatenación (+)", "Slicing [0:4]", "upper()", "lower()", "len()", "string_free()", "Ownership Explícito"].map((m) => (
              <li key={m} className="flex items-center gap-2">
                <Check className="h-3 w-3 text-green-500" /> {m}
              </li>
            ))}
          </ul>
        </CyberFrame>
      </div>

      {/* Code Example */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2">
            <Terminal className="text-green-500" />
            Ejemplo Real (Compilable Ahora)
          </h3>
          <span className="text-xs font-mono text-zinc-500 uppercase">test_10.ad / verified</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <CyberFrame title="SOURCE CODE" className="bg-black/50">
            <pre className="language-clike bg-transparent p-0 m-0 text-sm" suppressHydrationWarning>
              <code suppressHydrationWarning>{`// Arrays completos (NASM directo)
let arr = [1, 2, 3]
arr.append(4)
arr.insert(0, 0)
arr.sort()
arr.reverse()

// Strings avanzados
let s1 = "hola"
let s2 = "mundo"
let s3 = s1 + " " + s2
print s3.upper()
print s3[0:4]`}</code>
            </pre>
          </CyberFrame>

          <CyberFrame title="OUTPUT / BEHAVIOR" className="bg-zinc-900/50">
            <div className="space-y-4 font-mono text-sm">
              <div className="flex items-start gap-3">
                <Cpu className="h-5 w-5 text-blue-400 mt-1" />
                <div>
                  <h4 className="text-blue-400 font-bold mb-1">Ejecución Nativa</h4>
                  <p className="text-zinc-400 text-xs">Sin intérprete. Código máquina directo.</p>
                </div>
              </div>
              
              <div className="p-3 bg-black rounded border border-zinc-800 font-mono text-green-400 text-xs">
                {">"} HOLA MUNDO<br/>
                {">"} hola
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-zinc-950 p-2 rounded border border-zinc-800 text-center">
                  <div className="text-xs text-zinc-500">RAM Usage</div>
                  <div className="text-green-400 font-bold">~40 KB</div>
                </div>
                <div className="bg-zinc-950 p-2 rounded border border-zinc-800 text-center">
                  <div className="text-xs text-zinc-500">Startup</div>
                  <div className="text-green-400 font-bold">0ms</div>
                </div>
              </div>
            </div>
          </CyberFrame>
        </div>
      </div>
    </div>
  );
}

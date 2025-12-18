"use client";

import CyberFrame from "./CyberFrame";
import { Cpu, CheckCircle2, MemoryStick } from "lucide-react";

export default function ADeadCPU() {
  return (
    <section id="cpu" className="space-y-8">
      <div className="flex items-center gap-3 text-green-500 font-mono font-bold tracking-widest">
        <Cpu className="h-6 w-6" />
        ADead-CPU
      </div>
      <CyberFrame title="Objetivo" className="bg-black/60">
        <p className="text-sm text-zinc-400 font-mono">
          Generar ASM x86_64 limpio y determinista listo para CPU, con cumplimiento estricto del ABI de Windows x64 y propiedad explícita de memoria.
        </p>
      </CyberFrame>
      <CyberFrame title="Características" className="bg-black/60">
        <ul className="grid md:grid-cols-2 gap-3 text-sm text-zinc-300 font-mono">
          {[
            "Loops deterministas de alto rendimiento",
            "Syscalls directas cuando aplica",
            "ABI Windows x64 verificado",
            "Arrays y Strings en NASM directo",
            "Eliminación de código muerto",
            "Contratos de error retornables",
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              {item}
            </li>
          ))}
        </ul>
      </CyberFrame>
      <CyberFrame title="Ejemplo" className="bg-black/60">
        <pre className="language-nasm text-xs text-zinc-300 font-mono overflow-x-auto" suppressHydrationWarning>
          <code suppressHydrationWarning>{`section .text
global main
main:
  mov rax, 0
  mov rbx, 100000000
.loop:
  cmp rax, rbx
  jge .end
  inc rax
  jmp .loop
.end:
  ret`}</code>
        </pre>
      </CyberFrame>
    </section>
  );
}

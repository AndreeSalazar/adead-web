"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const asmCode = [
  "; ADead Core Runtime Entry Point",
  "section .text",
  "global _start",
  "",
  "_start:",
  "    ; Initialize Stack Frame",
  "    push rbp",
  "    mov rbp, rsp",
  "",
  "    ; CPU Feature Detection",
  "    mov eax, 1",
  "    cpuid",
  "    test edx, 1 << 25  ; Check SSE",
  "    jz .no_sse",
  "",
  "    ; Memory Allocation (Direct Syscall)",
  "    mov rax, 9          ; sys_mmap",
  "    mov rdi, 0",
  "    mov rsi, 4096",
  "    mov rdx, 3          ; PROT_READ | PROT_WRITE",
  "    mov r10, 34         ; MAP_PRIVATE | MAP_ANONYMOUS",
  "    mov r8, -1",
  "    mov r9, 0",
  "    syscall",
  "",
  "    ; ADead Deterministic Calculation",
  "    mov rbx, rax",
  "    mov rcx, 1000",
  ".loop:",
  "    mov [rbx], rcx",
  "    add rbx, 8",
  "    dec rcx",
  "    jnz .loop",
  "",
  "    ; Exit Gracefully",
  "    mov rax, 60         ; sys_exit",
  "    xor rdi, rdi",
  "    syscall",
  "",
  ".no_sse:",
  "    ; Fallback Error Handler",
  "    mov rax, 60",
  "    mov rdi, 1",
  "    syscall"
];

export default function AsmTerminal() {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentLine < asmCode.length) {
      const timeout = setTimeout(() => {
        setLines(prev => [...prev, asmCode[currentLine]]);
        setCurrentLine(prev => prev + 1);
        
        // Auto scroll
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
      }, 50); // Typing speed
      return () => clearTimeout(timeout);
    } else {
        // Reset animation loop
        const timeout = setTimeout(() => {
            setLines([]);
            setCurrentLine(0);
        }, 5000);
        return () => clearTimeout(timeout);
    }
  }, [currentLine]);

  return (
    <div className="relative w-full max-w-3xl mx-auto overflow-hidden rounded-xl border border-zinc-800 bg-black shadow-2xl">
      {/* Terminal Header */}
      <div className="flex items-center justify-between bg-zinc-900 px-4 py-2 border-b border-zinc-800">
        <div className="flex gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500/50" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
          <div className="h-3 w-3 rounded-full bg-green-500/50" />
        </div>
        <div className="text-xs font-mono text-zinc-500">adead_core.asm — x86_64</div>
        <div className="w-8" />
      </div>

      {/* Code Area */}
      <div 
        ref={scrollRef}
        className="h-[400px] overflow-y-auto p-6 font-mono text-sm leading-relaxed scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent"
      >
        <div className="flex flex-col gap-1">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex"
            >
              <span className="mr-4 w-6 select-none text-right text-zinc-700">{i + 1}</span>
              <span className={
                line.startsWith(";") ? "text-zinc-500" :
                line.includes(":") ? "text-yellow-400 font-bold" :
                line.trim().startsWith("mov") || line.trim().startsWith("push") || line.trim().startsWith("pop") ? "text-blue-400" :
                line.trim().startsWith("syscall") || line.trim().startsWith("cpuid") ? "text-purple-400" :
                "text-zinc-300"
              }>
                {line}
              </span>
            </motion.div>
          ))}
          <div className="animate-pulse text-green-500">_</div>
        </div>
      </div>

      {/* Overlay Glow & Scanlines */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-green-500/5" />
      <div 
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
            backgroundImage: "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))",
            backgroundSize: "100% 2px, 3px 100%"
        }}
      />
    </div>
  );
}

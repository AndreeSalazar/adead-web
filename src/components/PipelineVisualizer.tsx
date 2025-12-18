"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Zap, AlertTriangle } from "lucide-react";
import clsx from "clsx";

interface PipelineNode {
  id: string;
  label: string;
  subLabel?: string;
  type: "input" | "process" | "output" | "intermediate";
}

const primaryPipeline: PipelineNode[] = [
  { id: "src", label: "ADead (.ad)", type: "input" },
  { id: "parser", label: "Parser Manual", subLabel: "(Rust)", type: "process" },
  { id: "gen", label: "NASM Generator", subLabel: "(Rust)", type: "process" },
  { id: "asm", label: "ASM Virgen", type: "intermediate" },
  { id: "nasm", label: "NASM", type: "process" },
  { id: "obj", label: ".obj", type: "intermediate" },
  { id: "linker", label: "Linker", subLabel: "Zig/GCC/Clang", type: "process" },
  { id: "exe", label: ".exe", type: "output" },
];

const fallbackPipeline: PipelineNode[] = [
  { id: "src", label: "ADead (.ad)", type: "input" },
  { id: "parser", label: "Parser", subLabel: "(Rust)", type: "process" },
  { id: "cpp_gen", label: "C++ Generator", subLabel: "(Rust)", type: "process" },
  { id: "cpp_comp", label: "GCC++/Clang++", subLabel: "C++20/17", type: "process" },
  { id: "cleaner", label: "Rust Cleaner", type: "process" },
  { id: "asm", label: "ASM", type: "intermediate" },
  { id: "assembler", label: "NASM/GAS", type: "process" },
  { id: "obj", label: ".obj", type: "intermediate" },
  { id: "linker", label: "Linker", subLabel: "Zig/GCC/Clang", type: "process" },
  { id: "exe", label: ".exe", type: "output" },
];

const PipelineRow = ({ title, nodes, color, icon: Icon }: { title: string, nodes: PipelineNode[], color: string, icon: any }) => {
  return (
    <div className="mb-16 last:mb-0">
      <div className="flex items-center gap-3 mb-8">
        <div className={clsx("p-2 rounded-lg bg-opacity-20", color === "green" ? "bg-green-500 text-green-400" : "bg-amber-500 text-amber-400")}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold text-white tracking-wide">{title}</h3>
      </div>
      
      <div className="relative overflow-x-auto pb-8 scrollbar-hide">
        <div className="flex items-center min-w-max px-4">
          {nodes.map((node, index) => (
            <div key={node.id} className="flex items-center">
              {/* Node */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={clsx(
                  "relative flex flex-col items-center justify-center w-32 h-24 rounded-xl border backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]",
                  node.type === "input" && "bg-blue-500/10 border-blue-500/30 text-blue-200",
                  node.type === "process" && "bg-zinc-800/50 border-zinc-700 text-zinc-200",
                  node.type === "intermediate" && "bg-purple-500/10 border-purple-500/30 text-purple-200",
                  node.type === "output" && "bg-green-500/10 border-green-500/30 text-green-200"
                )}
              >
                <span className="text-sm font-bold text-center px-2">{node.label}</span>
                {node.subLabel && <span className="text-xs text-zinc-500 mt-1">{node.subLabel}</span>}
                
                {/* Active Indicator */}
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={clsx(
                    "absolute -bottom-1 w-1/2 h-0.5 rounded-full",
                    color === "green" ? "bg-green-500" : "bg-amber-500"
                  )}
                />
              </motion.div>

              {/* Connector */}
              {index < nodes.length - 1 && (
                <div className="relative w-16 h-0.5 bg-zinc-800 mx-2">
                   <motion.div
                    className={clsx("absolute top-0 left-0 h-full w-4 rounded-full", color === "green" ? "bg-green-500" : "bg-amber-500")}
                    animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: index * 0.2 }}
                  />
                  <ArrowRight className="absolute -right-1 -top-2.5 w-5 h-5 text-zinc-600" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function PipelineVisualizer() {
  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-zinc-950/50 rounded-3xl border border-zinc-800/50 backdrop-blur-xl">
      <div className="grid grid-cols-1 gap-12">
        <PipelineRow 
          title="PIPELINE PRINCIPAL - NASM PRIORITARIO" 
          nodes={primaryPipeline} 
          color="green" 
          icon={Zap}
        />
        <PipelineRow 
          title="PIPELINE FALLBACK - C++" 
          nodes={fallbackPipeline} 
          color="amber" 
          icon={AlertTriangle}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-12">
        <div className="p-6 rounded-2xl bg-green-500/5 border border-green-500/10">
          <h4 className="flex items-center gap-2 text-lg font-bold text-green-400 mb-4">
            <Check className="w-5 h-5" /> Prioridades
          </h4>
          <ul className="space-y-3 text-zinc-400">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500/50" />
              Generación directa de NASM x86_64
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500/50" />
              ASM virgen y simple para ejecución directa en CPU
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500/50" />
              Sin dependencias de GCC/Clang para código ADead estándar
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/10">
          <h4 className="flex items-center gap-2 text-lg font-bold text-amber-400 mb-4">
            <Zap className="w-5 h-5" /> Fallback
          </h4>
          <ul className="space-y-3 text-zinc-400">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500/50" />
              Fallback para características avanzadas que requieren C++ runtime
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500/50" />
              C++20 con fallback automático a C++17
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

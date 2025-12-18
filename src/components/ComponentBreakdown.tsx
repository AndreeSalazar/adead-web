"use client";

import { motion } from "framer-motion";
import { 
  FileCode2, 
  Rocket, 
  Settings2, 
  Trash2, 
  Binary, 
  Link2, 
  CheckCircle2, 
  AlertTriangle 
} from "lucide-react";
import clsx from "clsx";

const components = [
  {
    id: "parser",
    icon: FileCode2,
    title: "1. Parser Manual (Rust)",
    role: "Parsing directo y controlado de código ADead",
    features: [
      "Parsea while loops directamente",
      "Parsea if statements con bloques anidados",
      "Regex + Recursión para extracción",
      "Control total del parsing",
      "Genera AST interno limpio"
    ],
    path: "CORE/rust/crates/adead-parser/src/c_manual_parser.rs",
    color: "blue"
  },
  {
    id: "generator",
    icon: Rocket,
    title: "2. C++ Generator (Rust)",
    role: "Generación de código C++ optimizado desde AST",
    features: [
      "AST → Código C++ válido (C++20/17)",
      "std::vector<int64_t> para arrays",
      "RAII automático (sin gestión manual)",
      "constexpr/consteval para optimizaciones",
      "Detección automática C++20/C++17"
    ],
    path: "CORE/rust/crates/adead-parser/src/cpp_generator.rs",
    color: "purple"
  },
  {
    id: "compiler",
    icon: Settings2,
    title: "3. GCC/Clang++ (Compilador)",
    role: "Compilación de C++ a ASM optimizado",
    features: [
      "C++ → ASM (GAS, sintaxis Intel)",
      "Optimización -O2, -O3",
      "Templates optimizados",
      "Detección automática C++20/C++17"
    ],
    warning: "REQUERIDO: GCC/Clang++ es necesario para compilar C++ → ASM. No puede ser reemplazado por Zig.",
    color: "amber"
  },
  {
    id: "cleaner",
    icon: Trash2,
    title: "4. Rust Cleaner",
    role: "Limpieza final de ASM para producir código virgen",
    features: [
      "Elimina metadatos SEH (Windows)",
      "Elimina frame pointers innecesarios",
      "Optimiza movimientos redundantes",
      "Elimina NOPs y código muerto"
    ],
    path: "CORE/rust/crates/adead-parser/src/clean_asm.rs",
    color: "red"
  },
  {
    id: "assembler",
    icon: Binary,
    title: "5. NASM/GAS (Ensamblador)",
    role: "Convertir código ASM a archivos objeto",
    features: [
      "NASM: Sintaxis Intel (Windows)",
      "GAS: Sintaxis AT&T (Linux)",
      "Convierte ASM → .obj/.o",
      "Salida compatible estándar"
    ],
    color: "green"
  },
  {
    id: "linker",
    icon: Link2,
    title: "6. Linker (GCC/Clang o Zig)",
    role: "Enlazar código objeto en ejecutable",
    features: [
      "GCC/Clang: Linker tradicional",
      "Zig: Linker alternativo (opcional)",
      "Soporte cross-platform",
      "Zig NO reemplaza al compilador C++"
    ],
    color: "cyan"
  }
];

export default function ComponentBreakdown() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {components.map((comp, index) => {
        const Icon = comp.icon;
        return (
          <motion.div
            key={comp.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:bg-zinc-900 hover:shadow-xl hover:shadow-zinc-900/20"
          >
            <div className={clsx(
              "mb-4 flex h-12 w-12 items-center justify-center rounded-xl border bg-opacity-10",
              comp.color === "blue" && "border-blue-500/20 bg-blue-500 text-blue-400",
              comp.color === "purple" && "border-purple-500/20 bg-purple-500 text-purple-400",
              comp.color === "amber" && "border-amber-500/20 bg-amber-500 text-amber-400",
              comp.color === "red" && "border-red-500/20 bg-red-500 text-red-400",
              comp.color === "green" && "border-green-500/20 bg-green-500 text-green-400",
              comp.color === "cyan" && "border-cyan-500/20 bg-cyan-500 text-cyan-400"
            )}>
              <Icon className="h-6 w-6" />
            </div>

            <h3 className="mb-2 text-xl font-bold text-white">{comp.title}</h3>
            <p className="mb-4 text-sm font-medium text-zinc-400">{comp.role}</p>

            <ul className="mb-6 space-y-2">
              {comp.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-zinc-500">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-auto space-y-3">
              {comp.warning && (
                <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 p-3 text-xs text-amber-400">
                  <div className="flex items-center gap-2 font-bold mb-1">
                    <AlertTriangle className="h-3 w-3" />
                    IMPORTANTE
                  </div>
                  {comp.warning}
                </div>
              )}

              {comp.path && (
                <div className="rounded bg-zinc-950 px-3 py-2 font-mono text-[10px] text-zinc-600 border border-zinc-900 truncate">
                  {comp.path}
                </div>
              )}
            </div>
            
            <div className={clsx(
              "absolute inset-0 -z-10 opacity-0 transition-opacity group-hover:opacity-100 bg-gradient-to-br from-transparent to-transparent via-white/5 pointer-events-none"
            )} />
          </motion.div>
        );
      })}
    </div>
  );
}

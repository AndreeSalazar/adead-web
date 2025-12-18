"use client";

import { ShieldCheck, Flame, Eye, Cpu, Binary, Gauge } from "lucide-react";
import CyberFrame from "./CyberFrame";

const props = [
  {
    icon: ShieldCheck,
    title: "Determinismo absoluto",
    desc: "Sin GC ni runtime. El mismo binario, siempre.",
  },
  { icon: Cpu, title: "CPU directo", desc: "ASM virgen optimizado, sin capas intermedias." },
  { icon: Eye, title: "Transparencia total", desc: "Pipeline visible de extremo a extremo." },
  { icon: Binary, title: "Ejecutables mínimos", desc: "Tamaños en KB y arranque instantáneo." },
  { icon: Flame, title: "Rendimiento extremo", desc: "Aprovecha GCC/Clang y limpieza Rust." },
  { icon: Gauge, title: "Control fino", desc: "Propiedad explícita y contrato de errores." },
];

export default function ValueProps() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {props.map((p, i) => {
        const Icon = p.icon;
        return (
          <CyberFrame key={i} className="hover:bg-zinc-900 transition-colors">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center">
                <Icon className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1 font-mono">{p.title}</h4>
                <p className="text-sm text-zinc-500 font-mono">{p.desc}</p>
              </div>
            </div>
          </CyberFrame>
        );
      })}
    </div>
  );
}


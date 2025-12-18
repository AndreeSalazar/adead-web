"use client";

import CyberFrame from "./CyberFrame";
import { Skull, Users, Terminal } from "lucide-react";
import Link from "next/link";

export default function BrandIntro() {
  return (
    <CyberFrame className="bg-gradient-to-br from-black/80 to-zinc-900/80 border-2 border-white/10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-green-400 font-mono font-bold tracking-widest text-lg">
            <Skull className="h-7 w-7 animate-pulse" />
            ADead = ASM Dead
          </div>
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-300">Broma seria, misión real</h2>
          <p className="text-zinc-300 text-base font-mono leading-relaxed">
            "ASM Dead" porque pocos se atreven a mirarlo. ADead lo democratiza: expone el pipeline, elimina el miedo y facilita escribir bajo nivel con resultados nativos predecibles.
          </p>
          <div className="text-zinc-400 text-sm font-mono border-l-4 border-fuchsia-500 pl-4">
            Desarrollado por <span className="text-fuchsia-400 font-bold">Salazar-Interactive</span> — Eddi Andreé Salazar Matos
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/cpu" className="group block border-2 border-green-500/30 bg-gradient-to-br from-green-500/10 to-black/50 p-6 rounded-xl hover:border-green-500/60 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 hover:scale-105">
            <div className="flex items-center gap-3 text-green-400 font-mono font-bold tracking-widest mb-3 text-base">
              <Terminal className="h-5 w-5 group-hover:animate-pulse" />
              ADead-CPU
            </div>
            <div className="text-base text-zinc-200 font-mono mb-4 leading-relaxed">
              ASM virgen y determinista para CPU, cumplimiento estricto del ABI Windows x64.
            </div>
            <ul className="mt-4 text-sm text-zinc-400 font-mono space-y-2">
              <li className="flex items-center gap-2"><span className="text-green-500">▸</span> Generación NASM directa</li>
              <li className="flex items-center gap-2"><span className="text-green-500">▸</span> Ownership explícito y contratos de error</li>
              <li className="flex items-center gap-2"><span className="text-green-500">▸</span> Eliminación de código muerto</li>
            </ul>
          </Link>

          <Link href="/gpu" className="group block border-2 border-amber-400/30 bg-gradient-to-br from-amber-500/10 to-black/50 p-6 rounded-xl hover:border-amber-400/60 hover:shadow-xl hover:shadow-amber-500/20 transition-all duration-300 hover:scale-105">
            <div className="flex items-center gap-3 text-amber-300 font-mono font-bold tracking-widest mb-3 text-base">
              <Users className="h-5 w-5 group-hover:animate-pulse" />
              ADead-GPU
            </div>
            <div className="text-base text-zinc-200 font-mono mb-4 leading-relaxed">
              Lenguaje declarativo de envío a GPU con IR limpio y tecnologías de render determinista.
            </div>
            <ul className="mt-4 text-sm text-zinc-400 font-mono space-y-2">
              <li className="flex items-center gap-2"><span className="text-amber-400">▸</span> ADead-ISR: Adaptive Resolution Shading 2.0</li>
              <li className="flex items-center gap-2"><span className="text-amber-400">▸</span> ADead-RayTracing: GI SDF sin BVH</li>
              <li className="flex items-center gap-2"><span className="text-amber-400">▸</span> ADead-Vector3D y ADead-AA</li>
            </ul>
          </Link>
        </div>
      </div>
    </CyberFrame>
  );
}

"use client";

import Link from "next/link";
import { Terminal, ArrowRight } from "lucide-react";
import CyberFrame from "./CyberFrame";

export default function CTASection() {
  return (
    <CyberFrame title="Comienza en minutos" className="bg-black/60">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-2xl font-bold text-white mb-3">Construye sin runtime</h3>
          <p className="text-zinc-400 text-sm font-mono">
            Instala el compilador y genera ejecutables nativos mínimos. Transparente, rápido y determinista.
          </p>
        </div>
        <div className="flex gap-4 justify-end">
          <Link href="#start" className="group flex items-center gap-2 rounded bg-green-600 px-4 py-2 text-black text-sm font-bold uppercase tracking-widest hover:bg-green-500">
            Instalar <Terminal className="h-4 w-4" />
          </Link>
          <Link href="#docs" className="group flex items-center gap-2 rounded border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold uppercase tracking-widest hover:bg-white/10">
            Documentación <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </CyberFrame>
  );
}


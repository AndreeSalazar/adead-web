"use client";

import { Terminal, Copy, Check } from "lucide-react";
import CyberFrame from "./CyberFrame";
import { useState } from "react";
import Prism from "prismjs";
import { useEffect } from "react";

export default function QuickstartSection() {
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
      Prism.highlightAll();
  }, []);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-12">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Requirements */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6 font-mono flex items-center gap-2">
            <Terminal className="text-green-500" /> Requisitos del Sistema
          </h3>
          <CyberFrame title="WINDOWS (VERIFICADO)" className="mb-6">
            <ul className="space-y-4 text-sm font-mono text-zinc-300">
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">01.</span>
                <div>
                  <strong className="text-white">Rust (Stable)</strong>
                  <p className="text-zinc-500 text-xs">Compilador del core</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">02.</span>
                <div>
                  <strong className="text-white">GCC++ / Clang++</strong>
                  <span className="ml-2 text-[10px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded border border-red-500/30">REQUERIDO</span>
                  <p className="text-zinc-500 text-xs">Para pipeline C++ → ASM</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">03.</span>
                <div>
                  <strong className="text-white">NASM / GAS</strong>
                  <p className="text-zinc-500 text-xs">Ensamblador (ASM → .obj)</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">04.</span>
                <div>
                  <strong className="text-white">Zig (Opcional)</strong>
                  <span className="ml-2 text-[10px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/30">RECOMENDADO</span>
                  <p className="text-zinc-500 text-xs">Linker ligero y fácil de instalar</p>
                </div>
              </li>
            </ul>
          </CyberFrame>
        </div>

        {/* Installation */}
        <div>
           <h3 className="text-xl font-bold text-white mb-6 font-mono">Instalación Rápida</h3>
           <CyberFrame title="BASH / POWERSHELL" className="bg-black/80">
             <div className="relative group">
               <button 
                 onClick={() => copyToClipboard("git clone https://github.com/tuusuario/adead.git\ncd adead\ncd CORE/rust\ncargo build --release", "install")}
                 className="absolute right-2 top-2 p-1.5 rounded bg-white/5 hover:bg-white/10 text-zinc-400 transition-colors"
               >
                 {copied === "install" ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
               </button>
               <pre className="language-bash bg-transparent p-0 m-0 text-sm" suppressHydrationWarning>
                 <code suppressHydrationWarning>{`# Clonar el repo
git clone https://github.com/tuusuario/adead.git
cd adead

# Compilar el core
cd CORE/rust
cargo build --release`}</code>
               </pre>
             </div>
           </CyberFrame>
           
           <div className="mt-6 p-4 border border-zinc-800 bg-zinc-900/50 rounded-lg">
             <div className="text-xs font-mono text-zinc-500 mb-2">VERIFICAR INSTALACIÓN</div>
             <code className="text-sm font-mono text-green-400">.\VERIFICAR-STACK-COMPLETO.ps1</code>
           </div>
        </div>
      </div>

      {/* Usage Flow */}
      <div>
         <h3 className="text-xl font-bold text-white mb-6 font-mono text-center">Pipeline de Uso Básico</h3>
         <CyberFrame title="WORKFLOW COMPLETO" className="bg-zinc-950/80">
            <pre className="language-powershell bg-transparent p-0 m-0 text-xs overflow-x-auto" suppressHydrationWarning>
                 <code suppressHydrationWarning>{`# 1. Compilar ADead → ASM
.\\CORE\\rust\\target\\release\\adeadc.exe compile test.ad --backend cpp -o test.asm

# 2. Ensamblar ASM → OBJ
nasm -f win64 test.asm -o test.obj

# 3. Linkear OBJ → EXE (con Zig)
zig build-exe test.obj -target x86_64-windows -lc -o test.exe

# 4. Ejecutar
.\\test.exe`}</code>
               </pre>
         </CyberFrame>
      </div>
    </div>
  );
}

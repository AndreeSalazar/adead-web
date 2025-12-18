"use client";

import CyberFrame from "./CyberFrame";
import { Zap, CircuitBoard, CheckCircle2, Flame, Gauge, Layers, Terminal } from "lucide-react";
import Link from "next/link";

export default function ADeadGPU() {
  return (
    <section id="gpu" className="space-y-12">
      <div className="flex items-center gap-3 text-amber-400 font-mono font-bold tracking-widest">
        <CircuitBoard className="h-6 w-6" />
        ADead-GPU
      </div>
      <div className="text-xs text-zinc-500 font-mono">Target: NVIDIA RTX 3060 12GB · DirectX 12</div>
      <div className="text-center">
        <h2 className="text-4xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400">Deterministic GPU Submission</h2>
        <p className="mt-3 text-zinc-400 text-sm font-mono">IR limpio, envío directo a GPU y tecnologías matemáticas integradas.</p>
        <div className="mt-6 mx-auto max-w-3xl grid sm:grid-cols-3 gap-3">
          <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 inline-flex items-center gap-2"><Gauge className="h-3 w-3 text-amber-300" /> +75% rendimiento ISR</span>
          <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 inline-flex items-center gap-2"><Layers className="h-3 w-3 text-amber-300" /> IR intermedio verificable</span>
          <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 inline-flex items-center gap-2"><Flame className="h-3 w-3 text-amber-300" /> RT SDF sin ruido</span>
        </div>
      </div>
      <CyberFrame title="Visión" className="bg-amber-950/10">
        <p className="text-sm text-zinc-400 font-mono">
          Investigar un backend para kernels de cómputo que reflejen el estilo ADead: transparente, determinista y de bajo nivel, mapeado a APIs modernas.
        </p>
      </CyberFrame>
      <CyberFrame title="Tecnologías" className="bg-amber-950/10">
        <ul className="grid md:grid-cols-2 gap-4 text-sm text-zinc-300 font-mono">
          <li className="space-y-1">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400" />
              ADead-ISR — Intelligent Shading Rate
            </div>
            <div className="text-xs text-zinc-500">Adaptive Resolution Shading 2.0 (1x1 a 8x8) según importancia visual. +75% rendimiento, mejor calidad que DLSS, sin IA, funciona en cualquier GPU.</div>
          </li>
          <li className="space-y-1">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400" />
              ADead-RayTracing — Ray Tracing SDF
            </div>
            <div className="text-xs text-zinc-500">Iluminación global determinista (sin ruido Monte Carlo), cone/beam tracing, soporta formas matemáticas (Bézier, NURBS, CSG).</div>
          </li>
          <li className="space-y-1">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400" />
              ADead-Vector3D — Render 3D matemático
            </div>
            <div className="text-xs text-zinc-500">Inspirado en Illustrator: escalado infinito, anti‑aliasing perfecto, memoria mínima (~1KB vs ~1MB para mallas).</div>
          </li>
          <li className="space-y-1">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400" />
              ADead-AA — Anti‑aliasing SDF
            </div>
            <div className="text-xs text-zinc-500">Anti‑aliasing matemático con fwidth() y smoothstep. Independiente de resolución, cero memoria extra, bordes perfectos.</div>
          </li>
        </ul>
      </CyberFrame>

      <div className="grid lg:grid-cols-2 gap-8">
        <CyberFrame title="Filosofía — ES" className="bg-amber-950/10">
        <ul className="space-y-2 text-sm text-zinc-300 font-mono">
          <li>Declarativo para envío directo a GPU</li>
          <li>IR intermedio limpio</li>
          <li>Herramienta de investigación</li>
          <li>Mapeo 1:1 a comandos GPU</li>
          <li>Determinista y predecible</li>
        </ul>
      </CyberFrame>
      <CyberFrame title="Filosofía — NO ES" className="bg-amber-950/10">
        <ul className="space-y-2 text-sm text-zinc-300 font-mono">
          <li>Lenguaje general de propósito</li>
          <li>Motor de juegos</li>
          <li>Framework de producción</li>
          <li>Capa de abstracción</li>
          <li>Optimizador “inteligente” oculto</li>
        </ul>
      </CyberFrame>
      </div>

      <CyberFrame title="El problema que resolvemos" className="bg-amber-950/10">
        <div className="grid lg:grid-cols-2 gap-6 text-xs font-mono">
          <div className="space-y-2 text-zinc-400">
            <div className="font-bold text-white">Enfoque tradicional</div>
            <pre className="bg-black/40 p-3 rounded border border-white/10 overflow-x-auto" suppressHydrationWarning>
              <code suppressHydrationWarning>{`C++/C# → Engine → Driver → GPU
Overhead, guessing, ruido y basura`}</code>
            </pre>
          </div>
          <div className="space-y-2 text-zinc-400">
            <div className="font-bold text-white">ADead-GPU</div>
            <pre className="bg-black/40 p-3 rounded border border-white/10 overflow-x-auto" suppressHydrationWarning>
              <code suppressHydrationWarning>{`.gpu → IR Doc (clean) → GPU
Solo lo que la GPU necesita`}</code>
            </pre>
          </div>
        </div>
      </CyberFrame>
      <CyberFrame title="Borrador de kernel" className="bg-amber-950/10">
        <pre className="text-xs text-zinc-300 font-mono overflow-x-auto" suppressHydrationWarning>
          <code suppressHydrationWarning>{`kernel add(vecA, vecB, out) {
  idx = global_id()
  out[idx] = vecA[idx] + vecB[idx]
}`}</code>
        </pre>
        <div className="text-xs text-zinc-500 font-mono mt-2">
          Estado: investigación activa
        </div>
      </CyberFrame>

      <CyberFrame title="Demos disponibles" className="bg-amber-950/10">
        <ul className="grid md:grid-cols-2 gap-3 text-sm text-zinc-300 font-mono">
          {[
            "cube_demo.cpp — malla tradicional",
            "raymarching_demo.cpp — Vector3D",
            "hybrid_demo.cpp — LOD + SDF-AA",
            "advanced_rt_demo.cpp — Ray Tracing SDF",
            "isr_demo.cpp — Intelligent Shading Rate",
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-400" />
              {item}
            </li>
          ))}
        </ul>
      </CyberFrame>
      <CyberFrame title="Pipeline Overview" className="bg-amber-950/10">
        <pre className="text-xs text-zinc-300 font-mono overflow-x-auto" suppressHydrationWarning>
          <code suppressHydrationWarning>{`ADead-GPU Pipeline
==================

.gpu → Lexer → Parser (AST) → IR Compiler → Validator → IRDocument → DX12 Executor → GPU (RTX 3060)`}</code>
        </pre>
      </CyberFrame>
      <div className="grid lg:grid-cols-2 gap-8">
        <CyberFrame title="Lenguaje .gpu (Sintaxis)" className="bg-amber-950/10">
          <pre className="language-clike bg-transparent p-0 m-0 text-xs" suppressHydrationWarning>
            <code suppressHydrationWarning>{`# Shaders
shader vs "shaders/triangle_vs.cso"
shader ps "shaders/triangle_ps.cso"

# Recursos
buffer vertices f32x3 3 upload
buffer indices u32 36 default
texture albedo rgba8 1024 1024 default

# Pipeline gráfico
pipeline render:
  vertex vs
  pixel ps
  topology triangles
  cull back
  depth on
  blend alpha

# Pipeline compute
compute particles:
  shader cs
  threads 256 1 1

# Frame
frame main:
  clear color 0.1 0.1 0.15 1.0
  clear depth 1.0
  viewport 0 0 1280 720
  use pipeline render
  bind vertices slot 0 stride 12
  draw 3
  present`}</code>
          </pre>
        </CyberFrame>
        <CyberFrame title="Características Clave" className="bg-amber-950/10">
          <ul className="space-y-2 text-sm text-zinc-300 font-mono">
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-amber-400" /> Orden determinista de comandos</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-amber-400" /> Tipos GPU simples y explícitos</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-amber-400" /> IR limpio y validado</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-amber-400" /> Multi‑queue y async compute</li>
          </ul>
        </CyberFrame>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        <CyberFrame title="Build Rápido (Windows)" className="bg-amber-950/10">
          <pre className="language-powershell bg-transparent p-0 m-0 text-xs" suppressHydrationWarning>
            <code suppressHydrationWarning>{`# Requisitos: VS2022 Build Tools, Windows SDK, CMake >= 3.20
.\\build.ps1 -action build

# Manual CMake
cmake -B build -G "Visual Studio 17 2022" -A x64
cmake --build build --config Release`}</code>
          </pre>
        </CyberFrame>
        <CyberFrame title="Tests y Demos" className="bg-amber-950/10">
          <pre className="language-powershell bg-transparent p-0 m-0 text-xs" suppressHydrationWarning>
            <code suppressHydrationWarning>{`# Tests
.\\build\\bin\\Release\\adead_compiler_test.exe
.\\build\\bin\\Release\\adead_integration_test.exe

# Demos
.\\build\\bin\\Release\\adead_cube_demo.exe
.\\build\\bin\\Release\\adead_raymarching_demo.exe
.\\build\\bin\\Release\\adead_hybrid_demo.exe
.\\build\\bin\\Release\\adead_advanced_rt.exe
.\\build\\bin\\Release\\adead_isr_demo.exe`}</code>
          </pre>
        </CyberFrame>
      </div>
      <CyberFrame title="Roadmap (Resumen)" className="bg-amber-950/10">
        <ul className="grid md:grid-cols-2 gap-3 text-sm text-zinc-300 font-mono">
          {[
            "Fase 1‑2: Parser .gpu, IRDocument, DX12 backend",
            "Fase 3: Optimización (DCE, state sorting, barriers)",
            "Fase 4: Memoria (Aliasing, Pools, Frame Graph)",
            "Fase 5: Hot Reload (0.13ms, cache, watcher)",
            "Fase 6: DX12 Avanzado (multi‑queue, sync, pacing)",
            "Fase 7: Profiling (BarrierTracker, MemoryTracker, FPS)",
            "Fase 8‑10: Vector3D, Hybrid Renderer, RT SDF",
            "Fase 11: ISR (tamaño de pixel 1x1→8x8)",
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-2"><Zap className="h-4 w-4 text-amber-400" /> {item}</li>
          ))}
        </ul>
      </CyberFrame>
      <div className="grid lg:grid-cols-2 gap-8">
        <CyberFrame title="Vector3D vs Mallas" className="bg-amber-950/10">
          <pre className="text-xs text-zinc-300 font-mono overflow-x-auto" suppressHydrationWarning>
            <code suppressHydrationWarning>{`MALLAS (Triángulos)   | VECTORES (Matemáticas)
~1MB por modelo        | ~1KB por modelo
Zoom = Pixelado        | Zoom = PERFECTO`}</code>
          </pre>
        </CyberFrame>
        <CyberFrame title="RT SDF vs NVIDIA RT" className="bg-amber-950/10">
          <pre className="text-xs text-zinc-300 font-mono overflow-x-auto" suppressHydrationWarning>
            <code suppressHydrationWarning>{`NVIDIA RT Cores    | ADead‑RayTracing
BVH (triángulos)    | SDF (cualquier forma)
Memoria BVH         | Memoria mínima
Ruido Monte Carlo   | Determinista (sin ruido)`}</code>
          </pre>
        </CyberFrame>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Link href="/cpu" className="group flex items-center justify-center gap-2 rounded bg-amber-500/20 border border-amber-400/40 px-4 py-2 text-amber-300 text-xs font-bold uppercase tracking-widest hover:bg-amber-500/30">
          Ver ADead-CPU <Terminal className="h-4 w-4" />
        </Link>
        <Link href="#docs" className="group flex items-center justify-center gap-2 rounded bg-white/5 border border-white/10 px-4 py-2 text-zinc-300 text-xs font-bold uppercase tracking-widest hover:bg-white/10">
          Documentación
        </Link>
      </div>
    </section>
  );
}

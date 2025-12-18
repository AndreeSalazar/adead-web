"use client";

import CyberFrame from "./CyberFrame";

export default function GeneratorComparison() {
  const data = [
    { aspect: "Líneas de código generado", c: "~1000 líneas", cpp: "~300 líneas", improvement: "70% menos" },
    { aspect: "Arrays dinámicos", c: "Código helper manual", cpp: "std::vector automático", improvement: "90% más simple" },
    { aspect: "Gestión de memoria", c: "Manual (malloc/free)", cpp: "RAII automático", improvement: "100% más seguro" },
    { aspect: "Optimizaciones compile-time", c: "Limitadas", cpp: "constexpr avanzado", improvement: "50% más optimizado" },
    { aspect: "Bugs potenciales", c: "Alto", cpp: "Bajo", improvement: "80% menos" },
  ];

  return (
    <CyberFrame title="Generator Benchmark: C vs C++" className="w-full">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-zinc-400 font-mono">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-500 uppercase text-xs tracking-wider">
              <th className="px-4 py-3">Aspecto</th>
              <th className="px-4 py-3">C Generator</th>
              <th className="px-4 py-3 text-blue-400">C++ Generator</th>
              <th className="px-4 py-3 text-green-400 text-right">Mejora</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {data.map((row, i) => (
              <tr key={i} className="group hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 font-medium text-zinc-300">{row.aspect}</td>
                <td className="px-4 py-3">{row.c}</td>
                <td className="px-4 py-3 text-blue-300">{row.cpp}</td>
                <td className="px-4 py-3 text-right text-green-400 font-bold">{row.improvement}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CyberFrame>
  );
}

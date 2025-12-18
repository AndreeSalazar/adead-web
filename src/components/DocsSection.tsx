"use client";

import { FileText, Book, Star } from "lucide-react";
import CyberFrame from "./CyberFrame";

const docs = [
  { title: "Estado Final: Lenguaje Completo", stars: 3, url: "ESTADO-FINAL-LENGUAJE-COMPLETO.md", desc: "Visión general del estado 100% funcional." },
  { title: "ABI Oficial ADead", stars: 3, url: "ABI-ADEAD-OFICIAL.md", desc: "Especificación técnica de la ABI Windows x64." },
  { title: "Metas Python Style TOTAL", stars: 2, url: "METAS-PYTHON-STYLE-TOTAL.md", desc: "Roadmap hacia la sintaxis pura." },
  { title: "ASM Definitivo Virgen", stars: 2, url: "ASM-DEFINITIVO-VIRGEN-LIMPIO.md", desc: "Especificación del código generado." },
  { title: "Estado Actual", stars: 1, url: "docs/ESTADO-ACTUAL.md", desc: "Resumen ejecutivo del proyecto." },
  { title: "Características Funcionales", stars: 1, url: "docs/CARACTERISTICAS-FUNCIONALES.md", desc: "Lista detallada de features." },
];

export default function DocsSection() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {docs.map((doc, i) => (
        <a 
          key={i} 
          href={`https://github.com/tuusuario/adead/blob/main/${doc.url}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="group block h-full"
        >
          <CyberFrame className="h-full hover:bg-zinc-900 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <FileText className="h-6 w-6 text-zinc-500 group-hover:text-green-500 transition-colors" />
              <div className="flex gap-0.5">
                {[...Array(doc.stars)].map((_, j) => (
                  <Star key={j} className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
            </div>
            <h4 className="font-bold text-white mb-2 font-mono group-hover:underline decoration-green-500 underline-offset-4">
              {doc.title}
            </h4>
            <p className="text-sm text-zinc-500 font-mono">
              {doc.desc}
            </p>
          </CyberFrame>
        </a>
      ))}
    </div>
  );
}

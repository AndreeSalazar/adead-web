"use client";

import { useEffect } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-rust";
import "prismjs/components/prism-nasm";
import "prismjs/components/prism-bash";
import CyberFrame from "./CyberFrame";
import { ArrowDown } from "lucide-react";

export default function CodeFlowSection() {
  useEffect(() => {
    Prism.highlightAll();
  }, []);

  return (
    <div className="space-y-16">
      {/* 1. Parser Manual */}
      <div className="grid gap-6 lg:grid-cols-2 items-center">
        <div>
          <h3 className="text-xl font-bold text-green-400 mb-2 font-mono">1. Parser Manual (Rust)</h3>
          <p className="text-zinc-400 text-sm mb-4">Transforma el código fuente ADead en un AST interno limpio.</p>
          <CyberFrame title="adead_source.ad" className="bg-black/80 font-mono text-xs">
            <pre className="language-clike bg-transparent p-0 m-0" suppressHydrationWarning>
              <code suppressHydrationWarning>{`let arr = [1, 2, 3] 
arr.append(4) 
print arr[0] 
print len(arr)`}</code>
            </pre>
          </CyberFrame>
        </div>
        
        <div className="flex flex-col items-center">
          <ArrowDown className="lg:rotate-[-90deg] lg:mb-0 mb-4 text-zinc-600 h-8 w-8" />
        </div>

        <div>
           <CyberFrame title="internal_ast.rs" className="bg-zinc-900/50 font-mono text-xs border-dashed border-zinc-700">
            <pre className="language-rust bg-transparent p-0 m-0" suppressHydrationWarning>
              <code suppressHydrationWarning>{`Program { 
    statements: [ 
        Let { name: "arr", value: ArrayLiteral([1, 2, 3]) }, 
        MethodCall { object: "arr", method: "append", args: [4] }, 
        Print(Index { array: "arr", index: 0 }), 
        Print(Call { name: "len", args: ["arr"] }) 
    ] 
}`}</code>
            </pre>
          </CyberFrame>
        </div>
      </div>

      {/* 2. C++ Generator */}
      <div className="space-y-4">
         <div className="flex items-center gap-4">
            <div className="h-px bg-zinc-800 flex-1" />
            <h3 className="text-xl font-bold text-blue-400 font-mono">2. C++ Generator (Rust)</h3>
            <div className="h-px bg-zinc-800 flex-1" />
         </div>
         <p className="text-center text-zinc-400 text-sm">Genera código C++20 moderno y seguro con optimizaciones automáticas.</p>
         
         <CyberFrame title="generated_code.cpp" className="bg-zinc-900/80 font-mono text-xs">
            <pre className="language-cpp bg-transparent p-0 m-0" suppressHydrationWarning>
              <code suppressHydrationWarning>{`#include <iostream> 
#include <vector> 
#include <cstdint> 
#if __cplusplus >= 202002L 
#include <ranges> 
#include <format> 
#endif 

using namespace std; 

int main() { 
    vector<int64_t> arr = { 1LL, 2LL, 3LL }; 
    arr.push_back(4LL); 
    
    #if __cplusplus >= 202002L 
    cout << std::format("{}\\n", arr[0]); 
    cout << std::format("{}\\n", arr.size()); 
    #else 
    cout << arr[0] << endl; 
    cout << arr.size() << endl; 
    #endif 
    return 0; 
}`}</code>
            </pre>
          </CyberFrame>
      </div>

      {/* 3. ASM Cleaner */}
      <div className="grid gap-6 lg:grid-cols-2">
         <CyberFrame title="ASM Original (GCC Output)" variant="danger" className="bg-red-950/10">
            <div className="mb-2 text-xs text-red-400 font-bold">⚠️ ANTES DE RUST CLEANER</div>
            <pre className="language-nasm bg-transparent p-0 m-0 text-xs" suppressHydrationWarning>
              <code suppressHydrationWarning>{`main: 
    push rbp                ; Frame setup innecesario 
    mov rbp, rsp            ; Frame setup innecesario 
    .seh_pushreg rbp        ; SEH metadata (Windows) 
    .seh_stackalloc 16      ; SEH metadata 
    sub rsp, 16             ; Stack allocation innecesaria 
    ; ... código útil ... 
    leave                   ; Frame cleanup 
    ret`}</code>
            </pre>
         </CyberFrame>

         <CyberFrame title="ASM Virgen (ADead Output)" variant="success" className="bg-green-950/10">
            <div className="mb-2 text-xs text-green-400 font-bold">✅ DESPUÉS DE RUST CLEANER</div>
            <pre className="language-nasm bg-transparent p-0 m-0 text-xs" suppressHydrationWarning>
              <code suppressHydrationWarning>{`main: 
    ; Solo las instrucciones necesarias 
    mov rax, 42 
    ret`}</code>
            </pre>
         </CyberFrame>
      </div>
    </div>
  );
}

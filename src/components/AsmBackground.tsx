"use client";

import { useEffect, useRef, useState } from "react";

const asmInstructions = [
  "MOV RAX, 0x1", "PUSH RBP", "MOV RBP, RSP", "XOR RDI, RDI", 
  "SYSCALL", "POP RBP", "RET", "JMP .loop", "CMP EAX, 0", 
  "JE .exit", "LEA RDI, [REL msg]", "CALL printf", "MOV [RBP-8], RAX",
  "ADD RSP, 16", "IMUL RBX", "SHL RAX, 4", "OR RDX, 1",
  "0x55", "0x48", "0x89", "0xe5", "0x48", "0x83", "0xec", "0x10",
  "section .text", "global _start", "_start:", "sys_write", "sys_exit"
];

interface Column {
  x: number;
  y: number;
  speed: number;
  text: string[];
  opacity: number;
  fontSize: number;
}

export default function AsmBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    
    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    const fontSize = 14;
    const columns: Column[] = [];
    const numColumns = Math.floor(dimensions.width / (fontSize * 8)); // Estimate column width

    for (let i = 0; i < numColumns; i++) {
      columns.push({
        x: i * (fontSize * 10), // Spacing
        y: Math.random() * dimensions.height,
        speed: 0.5 + Math.random() * 1.5,
        text: Array(20).fill("").map(() => asmInstructions[Math.floor(Math.random() * asmInstructions.length)]),
        opacity: 0.05 + Math.random() * 0.15,
        fontSize: 12 + Math.random() * 4,
      });
    }

    let animationFrameId: number;

    const render = () => {
      // Clear with very slight fade for trail effect (optional, but clean clear is better for text)
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      // ctx.fillRect(0, 0, canvas.width, canvas.height);

      columns.forEach((col) => {
        ctx.fillStyle = `rgba(0, 255, 70, ${col.opacity})`;
        ctx.font = `${col.fontSize}px "JetBrains Mono", monospace`; // Assuming monospace font is available or fallback

        col.text.forEach((line, i) => {
          ctx.fillText(line, col.x, col.y + (i * col.fontSize * 1.2));
        });

        col.y += col.speed;

        // Reset if off screen
        if (col.y > canvas.height) {
          col.y = - (col.text.length * col.fontSize * 1.2);
          col.x = Math.random() * canvas.width; // Randomize x slightly or keep grid? Let's keep gridish
           // Actually, better to keep columns fixed x but random reset y
           col.y = -300;
           // Randomize content occasionally
           col.text = col.text.map(() => asmInstructions[Math.floor(Math.random() * asmInstructions.length)]);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [dimensions]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 bg-black"
      style={{ opacity: 0.4 }} // Global blend
    />
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ADead – ASM puro, determinismo total",
  description: "Lenguaje .ad con pipeline transparente: Parser Rust → C++/NASM → ASM virgen → Ejecutable nativo sin runtime.",
  keywords: [
    "ADead",
    "NASM",
    "asm",
    "lenguaje",
    "Rust",
    "C++",
    "Zig",
    "compilador",
  ],
  openGraph: {
    title: "ADead – ASM puro, determinismo total",
    description:
      "Pipeline dual (C++ y NASM directo), ASM limpio sin garbage collector ni runtime. Ejecutables mínimos y arranque instantáneo.",
    type: "website",
    locale: "es_ES",
    siteName: "ADead",
    url: "https://adead.local",
  },
  twitter: {
    card: "summary_large_image",
    title: "ADead – ASM puro, determinismo total",
    description:
      "Pipeline transparente y binarios nativos sin dependencias. Determinismo absoluto.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

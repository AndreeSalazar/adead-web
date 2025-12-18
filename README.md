# 🚀 ADead Web - Sitio Oficial

**Sitio web oficial del lenguaje ADead (ASM Dead)** - Democratizando el ASM con un pipeline transparente y binarios nativos deterministas.

> Desarrollado por **Salazar-Interactive** — Eddi Andreé Salazar Matos

---

## ✨ Características

- 🎨 **Diseño Moderno**: UI/UX profesional con gradientes, animaciones y efectos visuales
- ⚡ **Alto Rendimiento**: Optimizado con Next.js 16, Tailwind CSS 4 y React 19
- 📱 **Responsive**: Diseño adaptable para móvil, tablet y escritorio
- 🎯 **SEO Optimizado**: Metadata completa, Open Graph y Twitter Cards
- 🔗 **Compartir Fácil**: Botones para copiar enlace y enviar por email en cada página
- 🌐 **Deploy Ready**: Configurado para Vercel y GitHub Pages

---

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19 + TypeScript 5
- **Estilos**: Tailwind CSS 4
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **Syntax Highlighting**: Prism.js

---

## 🚀 Inicio Rápido

### Requisitos
- Node.js >= 18.18
- npm, yarn, pnpm o bun

### Instalación

```bash
# Clonar repositorio
git clone https://github.com/AndreeSalazar/adead-web.git
cd adead-web

# Instalar dependencias
npm install

# Desarrollo local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Comandos Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm start        # Servidor de producción
npm run lint     # Linter
```

---

## 📦 Deploy

### Vercel (Recomendado)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/AndreeSalazar/adead-web)

**Pasos:**
1. Conecta tu repositorio de GitHub con Vercel
2. Vercel detectará automáticamente Next.js
3. Haz clic en "Deploy"
4. ¡Listo! Tu sitio estará en `https://tu-proyecto.vercel.app`

### GitHub Pages

Ver instrucciones completas en [`DEPLOY.md`](./DEPLOY.md)

---

## 🎨 Mejoras Implementadas

### Hero Section
- ✅ Gradientes animados de fondo
- ✅ Badge de marca "Salazar-Interactive" con efecto glow
- ✅ Título con gradiente multicolor y drop-shadow
- ✅ Botones CTAs con efectos hover avanzados (scale + gradiente)
- ✅ Animaciones de entrada suaves

### Componentes
- ✅ **BrandIntro**: Rediseñado con gradientes y hover effects
- ✅ **CyberFrame**: Bordes con glow y efectos de scanline
- ✅ **Páginas CPU/GPU**: Hero sections profesionales con gradientes radiales
- ✅ **Navegación**: Links con transiciones suaves

### Funcionalidad
- ✅ Botones "Compartir" en CPU y GPU (copiar link + email)
- ✅ Responsive design completo
- ✅ Optimización de imágenes (AVIF, WebP)
- ✅ Metadata SEO completa

---

## 📁 Estructura del Proyecto

```
adead-web/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Página principal
│   │   ├── cpu/page.tsx      # Página ADead-CPU
│   │   ├── gpu/page.tsx      # Página ADead-GPU
│   │   ├── layout.tsx        # Layout global
│   │   └── globals.css       # Estilos globales
│   ├── components/
│   │   ├── BrandIntro.tsx    # Intro de marca
│   │   ├── CyberFrame.tsx    # Contenedor estilizado
│   │   ├── ADeadCPU.tsx      # Componente CPU
│   │   ├── ADeadGPU.tsx      # Componente GPU
│   │   └── ...               # Otros componentes
│   └── prismjs.d.ts          # Tipos TypeScript
├── public/                    # Archivos estáticos
├── next.config.ts            # Configuración Next.js
├── tsconfig.json             # Configuración TypeScript
├── package.json              # Dependencias
├── vercel.json               # Config Vercel
├── DEPLOY.md                 # Guía de deploy
└── README.md                 # Este archivo
```

---

## 🔗 Enlaces

- **Repositorio ADead**: [github.com/AndreeSalazar/ASM-en-ADEAD-NASM](https://github.com/AndreeSalazar/ASM-en-ADEAD-NASM)
- **Documentación Next.js**: [nextjs.org/docs](https://nextjs.org/docs)
- **Vercel**: [vercel.com](https://vercel.com)

---

## 📄 Licencia

Proyecto desarrollado por **Salazar-Interactive**

---

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/mejora`)
3. Commit tus cambios (`git commit -m 'Agregar mejora'`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

---

**Hecho con 💚 por Salazar-Interactive**

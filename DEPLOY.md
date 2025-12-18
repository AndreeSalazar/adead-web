# 🚀 Guía de Deploy - ADead Web

## Deploy en Vercel (Recomendado)

Vercel es la plataforma oficial para Next.js y ofrece deploy automático, SSL gratis y CDN global.

### Opción 1: Deploy desde GitHub (Recomendado)

1. **Sube tu código a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - ADead Web"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/adead-web.git
   git push -u origin main
   ```

2. **Conecta con Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Haz clic en "Add New Project"
   - Importa tu repositorio de GitHub
   - Vercel detectará automáticamente Next.js
   - Haz clic en "Deploy"

3. **¡Listo!** Tu sitio estará en: `https://tu-proyecto.vercel.app`

### Opción 2: Deploy con Vercel CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Hacer login
vercel login

# Deploy
vercel

# Deploy a producción
vercel --prod
```

---

## Deploy en GitHub Pages (Alternativa)

GitHub Pages requiere exportar Next.js como sitio estático.

### Configuración para GitHub Pages:

1. **Actualiza `next.config.ts`:**
   ```typescript
   const nextConfig: NextConfig = {
     output: 'export',
     basePath: '/nombre-repo',
     images: {
       unoptimized: true,
     },
   };
   ```

2. **Agrega script en `package.json`:**
   ```json
   "scripts": {
     "export": "next build && next export"
   }
   ```

3. **Deploy:**
   ```bash
   npm run export
   git add out -f
   git commit -m "Deploy to GitHub Pages"
   git subtree push --prefix out origin gh-pages
   ```

4. **Configura GitHub Pages:**
   - Ve a Settings → Pages
   - Source: Deploy from branch `gh-pages`
   - Tu sitio estará en: `https://TU_USUARIO.github.io/nombre-repo`

---

## Variables de Entorno (Opcional)

Si necesitas variables de entorno, crea `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
NEXT_PUBLIC_GITHUB_REPO=https://github.com/AndreeSalazar/ASM-en-ADEAD-NASM.git
```

En Vercel, agrégalas en: Project Settings → Environment Variables

---

## Comandos Útiles

```bash
# Desarrollo local
npm run dev

# Build de producción
npm run build

# Iniciar servidor de producción
npm start

# Linter
npm run lint
```

---

## Dominio Personalizado

### En Vercel:
1. Ve a Project Settings → Domains
2. Agrega tu dominio
3. Configura DNS según las instrucciones

### En GitHub Pages:
1. Agrega archivo `CNAME` en `/public` con tu dominio
2. Configura DNS:
   - Tipo A → `185.199.108.153`
   - Tipo A → `185.199.109.153`
   - Tipo A → `185.199.110.153`
   - Tipo A → `185.199.111.153`

---

## Troubleshooting

### Error: "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error de build en Vercel
- Verifica que `package.json` tenga todas las dependencias
- Revisa los logs en Vercel Dashboard
- Asegúrate de usar Node.js >= 18.18

### Imágenes no cargan
- En Vercel: usa `next/image` con dominios configurados
- En GitHub Pages: usa `<img>` estándar o `unoptimized: true`

---

## Optimizaciones Aplicadas

✅ **Rendimiento:**
- Compresión automática
- Formatos de imagen modernos (AVIF, WebP)
- Standalone output para menor tamaño

✅ **SEO:**
- Metadata optimizada
- Open Graph tags
- Twitter Cards

✅ **Seguridad:**
- `poweredByHeader: false`
- React Strict Mode

---

## Soporte

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **GitHub Pages:** https://pages.github.com

---

**Desarrollado por Salazar-Interactive**  
Eddi Andreé Salazar Matos

# ⚡ Quick Start - ADead Web

## 🚀 Deploy en 3 Pasos (Vercel)

### 1️⃣ Sube a GitHub

```bash
# Inicializa git (si no lo has hecho)
git init
git add .
git commit -m "🎨 Mejoras visuales completas + deploy ready"

# Crea repositorio en GitHub y conecta
git remote add origin https://github.com/TU_USUARIO/adead-web.git
git branch -M main
git push -u origin main
```

### 2️⃣ Deploy en Vercel

1. Ve a [vercel.com](https://vercel.com) y haz login con GitHub
2. Click en **"Add New Project"**
3. Selecciona tu repositorio `adead-web`
4. Vercel detectará Next.js automáticamente
5. Click en **"Deploy"** (no cambies nada)
6. ⏳ Espera 2-3 minutos...
7. ✅ **¡Listo!** Tu sitio estará en `https://adead-web.vercel.app`

### 3️⃣ Comparte tu Sitio

Tu sitio ya tiene botones de compartir en las páginas CPU y GPU:
- 📋 **Copiar enlace**: Copia la URL al portapapeles
- 📧 **Enviar por email**: Abre cliente de email con el link

---

## 💻 Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Abrir en navegador
# http://localhost:3000
```

---

## 🎨 Mejoras Implementadas

### ✨ Diseño Visual
- Gradientes animados en hero section
- Botones con efectos hover profesionales
- Tipografía mejorada con gradientes de texto
- Animaciones suaves de entrada
- Responsive design completo

### 🔧 Funcionalidad
- Botones compartir en CPU/GPU
- Navegación mejorada
- SEO optimizado
- Configuración de deploy lista

### 📦 Archivos Creados
- `vercel.json` - Config Vercel
- `DEPLOY.md` - Guía completa
- `README.md` - Documentación
- `CHANGELOG.md` - Historial de cambios
- `robots.txt` - SEO
- `.vercelignore` - Deploy optimizado

---

## 🔗 URLs Importantes

Después del deploy, tendrás:
- **Sitio principal**: `https://tu-proyecto.vercel.app`
- **Página CPU**: `https://tu-proyecto.vercel.app/cpu`
- **Página GPU**: `https://tu-proyecto.vercel.app/gpu`

---

## 🆘 Problemas Comunes

### Error: "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error en build
```bash
npm run build
# Revisa los errores en consola
```

### Vercel no detecta Next.js
- Asegúrate de que `package.json` tenga `"next": "16.0.10"`
- Verifica que exista `next.config.ts`

---

## 📞 Soporte

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Repositorio ADead**: https://github.com/AndreeSalazar/ASM-en-ADEAD-NASM

---

**¡Tu sitio está listo para deploy! 🎉**

Desarrollado por **Salazar-Interactive**

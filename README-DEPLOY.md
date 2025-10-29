# Guía de Despliegue - Quiz de Educación Vial

## 🚀 Opciones de Hosting

### Opción 1: Vercel (Recomendado para Next.js)
1. Instala Vercel CLI: `npm i -g vercel`
2. En la carpeta del proyecto, ejecuta: `vercel`
3. Sigue las instrucciones en pantalla
4. ¡Listo! Tu app estará en línea

**O desde el navegador:**
- Ve a [vercel.com](https://vercel.com)
- Conecta tu repositorio de GitHub
- Vercel detectará Next.js automáticamente
- Haz click en "Deploy"

---

### Opción 2: Netlify
1. Instala Netlify CLI: `npm i -g netlify-cli`
2. Ejecuta: `netlify deploy --prod`
3. Sigue las instrucciones

**O desde el navegador:**
- Ve a [netlify.com](https://netlify.com)
- Conecta tu repositorio
- Configura:
  - Build command: `npm run build`
  - Publish directory: `.next`

---

### Opción 3: Hosting Tradicional (cPanel, FTP, etc.)
Si tu hosting soporta Node.js:

#### Archivos a subir:
```
✓ app/
✓ components/
✓ hooks/
✓ lib/
✓ public/
✓ styles/
✓ .next/          (carpeta de build)
✓ next.config.mjs
✓ package.json
✓ tsconfig.json
✓ postcss.config.mjs
✓ next-env.d.ts
```

#### Pasos:
1. Sube todos los archivos via FTP/SFTP
2. En tu servidor, ejecuta:
   ```bash
   npm install --production
   npm run start
   ```
3. Configura un PM2 o similar para mantener el proceso activo:
   ```bash
   npm install -g pm2
   pm2 start npm --name "pdf-quiz" -- start
   pm2 save
   pm2 startup
   ```

#### Variables de entorno legibles por el servidor (si aplica):
- `PORT`: Puerto donde correrá (default: 3000)
- `NODE_ENV`: production

---

### Opción 4: Export Estático
Si prefieres un sitio completamente estático:

1. Modifica `next.config.mjs` para agregar `output: 'export'`
2. Ejecuta: `npm run build`
3. Los archivos estáticos estarán en la carpeta `out/`
4. Sube la carpeta `out/` completa a cualquier hosting estático

---

## 📋 Checklist Pre-Deploy

- [x] Build completado exitosamente
- [x] Error de hidratación solucionado
- [ ] Probar localmente con `npm run start`
- [ ] Verificar que todas las imágenes cargan correctamente
- [ ] Comprobar que el localStorage funciona (parte del quiz)

---

## 🔧 Comandos Útiles

```bash
# Desarrollo local
npm run dev

# Build de producción
npm run build

# Probar build localmente
npm run start

# Limpiar build
rm -rf .next
```

---

## ⚠️ Nota sobre pnpm-lock.yaml
Si usas npm (y no pnpm), puedes eliminar `pnpm-lock.yaml` para evitar el warning.
<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
delete_file

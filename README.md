# Nuestro Álbum de Recuerdos 💜

Proyecto en **React + TypeScript + Tailwind CSS** en tonos morado y lavanda, optimizado para móvil y listo para desplegar gratis en Vercel o Netlify.

## Cómo personalizarlo en 2 minutos
1. Abre el archivo `src/data/album.ts`.
2. Cambia:
   - `coupleTitle` (ej. `"Sofía & Julio"`)
   - `startDate` (fecha de inicio para el contador en vivo)
   - `chapters` (fotos, fechas y dedicatorias)
   - `finalLetter` y `coupons`
3. Para usar tus propias fotos y canción:
   - Coloca tus fotos optimizadas (`.webp` o `.jpg`) en la carpeta `public/fotos/` y pon `"/fotos/foto1.webp"` en `src/data/album.ts`.
   - Coloca tu canción favorita en `public/musica.mp3` (si aún no pones un `.mp3`, el reproductor incluye una melodía ambiental suave de respaldo).

## Cómo probarlo en tu PC
```powershell
cd c:\Users\Julio\Pictures\album-recuerdos
npm install
npm run dev
```

## Cómo subirlo gratis a Internet (Vercel o Netlify)
1. Sube esta carpeta a GitHub o usa `npx vercel` / arrastra la carpeta `dist/` (tras `npm run build`) a **Netlify Drop**.
2. ¡Copia el enlace y envíalo por WhatsApp!

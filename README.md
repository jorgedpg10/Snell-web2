# Snell Web (Next.js)

Sitio de **snell.com.ec** migrado de Lovable a Next.js (App Router) con exportación 100% estática.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # genera la carpeta out/ lista para subir
```

## Dónde cambiar cosas

- Textos, teléfono, correo, servicios: `lib/site.ts`
- Página: `app/page.tsx`
- SEO global (título, descripción, Open Graph, palabras clave): `app/layout.tsx`
- Datos estructurados (schema.org): `components/JsonLd.tsx`
- Colores y tipografía: `app/globals.css`
- Logo/isotipo: `public/snell-logo.webp`, `public/snell-logo-full.webp`, `public/snell-isotipo.webp` (usados en `components/Logo.tsx`). Favicon: `app/icon.png` y `app/apple-icon.png`. Imagen para redes: `public/og.png`

## SEO incluido

- Título, descripción, palabras clave y URL canónica
- Open Graph y Twitter Card con imagen 1200x630
- `sitemap.xml`, `robots.txt` y `manifest.webmanifest` generados automáticamente
- JSON-LD: Organization, ProfessionalService (Guayaquil, Ecuador), WebSite y WebPage
- HTML semántico (un solo H1, secciones con encabezados, `<address>`), `lang="es-EC"`
- Fuente auto-alojada con `next/font` (sin bloqueos), cero JavaScript innecesario

Despliegue en AWS: ver `DEPLOY.md`.

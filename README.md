# camilalonart.com

Sitio web portafolio construido con Next.js 14, TypeScript y Styled Components.
Alojado en GitHub Pages en [camilalonart.com](https://www.camilalonart.com).

## Engineering: enlaces directos

Estas tres paginas forman un espacio independiente con navegacion entre ellas.
No se anuncian en la portada, los menus generales ni el sitemap; tienen `noindex`
en EN y ES. **No son privadas:** cualquiera con el enlace puede acceder y compartirlo.
Los enlaces del dominio estaran disponibles despues de publicar estos cambios.

| Pagina | Espanol | English |
|---|---|---|
| Engineering / inicio | [Abrir](https://www.camilalonart.com/es/tech/engineering/) | [Open](https://www.camilalonart.com/tech/engineering/) |
| Experience & Resume | [Abrir](https://www.camilalonart.com/es/tech/experience/) | [Open](https://www.camilalonart.com/tech/experience/) |
| Tech Courses | [Abrir](https://www.camilalonart.com/es/tech/courses/) | [Open](https://www.camilalonart.com/tech/courses/) |

Con `npm run dev` (puerto predeterminado 3000):
[Engineering](http://localhost:3000/es/tech/engineering/) ·
[Experiencia y CV](http://localhost:3000/es/tech/experience/) ·
[Cursos](http://localhost:3000/es/tech/courses/).
Para ingles, quita `/es` de la URL; si usas otro puerto, reemplaza `3000`.

Vista local del exportado `out/` en el puerto 3090 (requiere el servidor local activo):
[Engineering](http://127.0.0.1:3090/es/tech/engineering/) ·
[Experiencia y CV](http://127.0.0.1:3090/es/tech/experience/) ·
[Cursos](http://127.0.0.1:3090/es/tech/courses/).

Contenido editable: `src/data/techPortfolio.ts`. Agrega experiencia en
`experiences` y cursos en `courses`, con los campos EN/ES de sus interfaces.
`resumePaths.en` y `resumePaths.es` aceptan la ruta publica del PDF correspondiente
(por ejemplo `/downloads/resume-en.pdf`, con el archivo en `public/downloads/`).
El enlace de descarga aparece solo cuando hay una ruta para el idioma activo.
Sin registros, se muestran estados de preparacion: no hay empleos, precios,
cursos ni archivos de CV ficticios. El perfil de LinkedIn usa `SITE_CONFIG`.

Textos de interfaz: `src/i18n/locales/tech-content.en.json` y
`tech-content.es.json`. Estilos/componentes compartidos: `src/components/tech/`.
No edites los adaptadores ES generados; ejecuta `npm run generate-locales`.
Revisa los datos personales del CV antes de agregar un PDF a `public/`.

## Imagenes adaptativas

`npm run dev` y `npm run build` generan automaticamente versiones WebP de hasta
480, 960 y 1600 px con Sharp. Los originales en `public/images/` no se modifican.
El navegador elige el tamano adecuado mediante `srcset`; no se necesita un servidor
de optimizacion ni un servicio externo. Las versiones generadas viven en
`public/responsive-images/` (ignorado por Git). El manifiesto
`src/data/image-manifest.generated.json` se regenera a partir de los originales.
La primera ejecucion tarda mas; las siguientes reutilizan derivados por hash.

Al terminar el build se optimizan tambien las copias de imagenes en `out/images/`
(hasta 2048 px, conservando las URLs) para mantener la publicacion por debajo del
presupuesto de 950 MB de GitHub Pages. Los originales del repositorio permanecen
intactos; el cache local esta en `.cache/published-images/`.

Usa `SecureImage` o `next/image` para nuevas imagenes. Para galerias que requieren
un `img` nativo, usa `ResponsiveImage` y proporciona `sizes` segun su ancho real.
Despues de agregar fotos puedes ejecutar `npm run generate-responsive-images`.

## Ingles y espanol

Las URLs actuales se conservan en ingles; las versiones en espanol estan bajo
`/es/`. Edita las paginas compartidas en `src/app/(english)/` y sus diccionarios
EN/ES, no los adaptadores generados de `src/app/(spanish)/es/`.
`npm run build` regenera las rutas y `npm run check:translations` comprueba
claves y referencias. Consulta [I18N_README.md](I18N_README.md) para agregar
contenido, enlaces y metadatos sin perder el idioma ni los datos de formularios.

## Publicacion segura

Las pull requests ejecutan una compilacion del sitio estatico y una comprobacion
de bloques de claves privadas y tokens de GitHub antes de publicar. Tambien puedes
ejecutar `node scripts/check-secrets.js` localmente. Esta comprobacion es limitada:
no sustituye la revision de secretos ni garantiza que no existan otros tipos de credenciales.

`npm run check:site`, despues del build, comprueba destinos del sitemap,
canonicals, idiomas, encabezados, enlaces locales, imagenes y datos estructurados.
La publicacion usa solamente `deploy.yml`; `build.yml` es una compilacion manual
sin permisos de publicacion. Los permisos de Pages se limitan al trabajo de deploy.

Una clave privada incluida alguna vez en Git debe considerarse expuesta: quitar
el archivo no la revoca ni elimina el historial. Revocala donde este autorizada,
revisa sus accesos y coordina la limpieza del historial antes de reutilizar clones.
Nunca guardes claves privadas en este repositorio.

El sitio usa exportacion estatica: GitHub Pages no ejecuta rutas POST de Next.js.
Los formularios deben usar un proveedor externo configurado o permitir abrir un
borrador de correo. Abrir el correo no equivale a enviar una consulta.

Los metadatos se definen en los layouts de cada ruta. `src/app/sitemap.ts` genera
el sitemap a partir de las paginas publicadas, las colecciones y los eventos;
las paginas pendientes y los alias no se anuncian como paginas canonicas.

---

## Gestionar secciones en la página principal

La página principal (`/`) muestra dos listas: **Secciones visibles** (completadas) y **Secciones escondidas** (en desarrollo).

**Secciones visibles actuales:**
- Wedding & Couples Photography
- Pet Photography  
- Professional Headshots
- Family & Maternity Photography
- Wildlife Photography
- Traditional Art

**Secciones escondidas actuales:**
- Digital Art
- Brand Identity
- Graphic Recording
- UX/UI Design
- Tech & Engineering

### Cambiar una sección de escondida a visible

1. Abre `src/config/sections.ts`
2. Encuentra la sección en `hiddenSections[]`
3. Córtala y pégala en `visibleSections[]`

**Antes:**
```typescript
export const hiddenSections: Section[] = [
  {
    id: 'digital-art',
    title: 'Digital Art',
    description: 'Digital illustrations and designs',
    href: '/my-art/digital-art',
    icon: '🖼️',
    category: 'art',
  },
  // ... más
];
```

**Después:**
```typescript
export const visibleSections: Section[] = [
  // ... secciones existentes
  {
    id: 'digital-art',
    title: 'Digital Art',
    description: 'Digital illustrations and designs',
    href: '/my-art/digital-art',
    icon: '🖼️',
    category: 'art',
  },
];
```

4. Guarda, commit y push:
```bash
git add src/config/sections.ts
git commit -m "Move Digital Art to visible sections"
git push
```

### Agregar una sección completamente nueva

1. Edita `src/config/sections.ts`
2. Agrega a `visibleSections` o `hiddenSections`:

```typescript
{
  id: 'my-new-section',           // ID único, sin espacios
  title: 'My New Section',         // Nombre visible
  description: 'Brief description of the section',
  href: '/path/to/page',          // Ruta en src/app/
  icon: '🎨',                     // Emoji que represente la sección
  category: 'art|photography|services|other',
},
```

3. **Importante:** Asegúrate que la página exista en `src/app/` en la ruta especificada
4. Commit y push

---

## Agregar nuevas fotos

### Fotos de sesiones fotográficas (pets, bodas, familia, headshots, wildlife)

Sigue estos pasos para cada galería:

**1. Coloca las fotos** en la carpeta correspondiente:

| Sección | Carpeta |
|---|---|
| Mascotas | `public/images/pets/gallery/` |
| Bodas y parejas | `public/images/wedding/gallery/` |
| Familia y maternidad | `public/images/family/gallery/` |
| Headshots | `public/images/headshots/gallery/` |
| Wildlife | `public/images/wildlife/gallery/` |

**2. Convierte a WebP y limpia**:

```sh
npm run webp-convert      # convierte los JPGs/PNGs/HEICs nuevos a WebP (omite los que ya están)
npm run webp-cleanup      # borra los originales (JPG/PNG/HEIC) que ya tienen su .webp
npm run generate-images   # regenera automáticamente el JSON de la galería
```

> ⚠️ Requiere `cwebp`: instálalo una vez con `brew install webp`
> ⚠️ Guarda los originales en un disco externo ANTES de correr `webp-cleanup`

**3. Verifica y sube:**
```sh
npm run build   # verifica que todo funcione
git push origin main
```

---

### Agregar una colección nueva de arte tradicional

Una **colección** es un grupo de pinturas bajo un tema común (ej: "Fuego Interior", "Carrying Home").

**1. Crea una carpeta** para la colección:
```
public/images/art/traditionalArt/Tu Colección/
```

**2. Coloca las imágenes** en esa carpeta (en cualquier formato JPG/PNG).

**3. Convierte a WebP**:
```sh
npm run webp-convert      # convierte todo a WebP (JPG/PNG/HEIC → WebP)
npm run webp-cleanup      # borra los originales (JPG/PNG/HEIC) que ya tienen .webp
```

**4. Registra la colección** en `src/data/artPortfolio.ts`:

```ts
{
  id: "nombre-sin-espacios",           // usado en URLs
  name: "Nombre de la Colección",
  period: "2024" or "2023–2024",
  description: "Una frase sobre el tema de la colección",
  paintings: [
    {
      id: "painting-id-01",
      title: "Título de la pintura",
      materials: "Óleo sobre lino",
      size: "60 × 80 cm",
      year: 2024,
      images: ["/images/art/traditionalArt/Tu Colección/imagen.webp"],
    },
    // agregar más pinturas...
  ],
}
```

Agrega este bloque al array `collections` en el archivo.

**5. Verifica y sube:**
```sh
npm run build
git push origin main
```

---

### Agregar fotos y videos de detalles a una pintura

La página de cada pintura puede mostrar una sección "Details" con imágenes y videos mezclados. Los videos muestran un thumbnail estático hasta que el visitante hace clic — no se descarga ningún byte de video hasta ese momento.

**1. Coloca los archivos** en la carpeta de la pintura:
```
public/images/art/traditionalArt/Tu Colección/
  proceso.mov        ← video crudo (cualquier formato)
  detalle1.jpg       ← foto de detalle
```

**2. Convierte imágenes a WebP** (como siempre):
```sh
npm run webp-convert
npm run webp-cleanup
```

**3. Procesa los videos** (requiere `ffmpeg`):
```sh
npm run video-check         # previsualiza qué se procesaría (sin cambios)
npm run video-convert       # comprime y extrae poster
npm run video-cleanup-check # muestra qué originales se borrarían (sin cambios)
npm run video-cleanup       # borra los videos originales que ya tienen su _opt.mp4
```

> ⚠️ Requiere `ffmpeg`: instálalo una vez con `brew install ffmpeg`
> ⚠️ Guarda los videos originales en un disco externo ANTES de correr `video-cleanup`

El script genera por cada video:
- `proceso_opt.mp4` — comprimido, sin audio, listo para web
- `proceso_poster.webp` — primer frame como thumbnail

**4. Registra los detalles** en `src/data/artPortfolio.ts` con el campo `details`:

```ts
{
  id: "painting-01",
  title: "Título",
  materials: "Óleo",
  size: "70 × 90 cm",
  year: 2024,
  images: ["/images/art/traditionalArt/Tu Colección/principal.webp"],
  details: [
    "/images/art/traditionalArt/Tu Colección/detalle1.webp",   // imagen
    {
      type: "video",
      src: "/images/art/traditionalArt/Tu Colección/proceso_opt.mp4",
      poster: "/images/art/traditionalArt/Tu Colección/proceso_poster.webp",
    },
    "/images/art/traditionalArt/Tu Colección/detalle2.webp",   // imagen
  ],
}
```

El orden del array controla el orden en el grid.

---

### Agregar un escrito largo a una pintura ("Artist's Statement")

Si quieres que una pintura tenga un escrito personal que se muestre solo en su página:

En `src/data/artPortfolio.ts`, agrega el campo `thoughts` a la pintura:

```ts
{
  id: "painting-01",
  title: "Título",
  materials: "Óleo",
  size: "70 × 90 cm",
  year: 2024,
  images: ["/images/art/traditionalArt/Carpeta/imagen.webp"],
  thoughts: "Aquí escribes la reflexión personal sobre esta obra. Puede ser un párrafo largo. Aparecerá en la página de la pintura bajo el título 'Artist's Statement'.",
}
```

El escrito se mostrará automáticamente en la página de la pintura (no en galerías ni miniaturas).

---

## Si quieres ver antes qué va a hacer cada script (modo seguro)

Cada comando destructivo tiene una versión de previsualización:

```sh
npm run webp-check         # muestra qué imágenes se convertirán (sin cambios)
npm run webp-cleanup-check # muestra qué originales se borrarían (sin cambios)
npm run refs-check         # muestra qué referencias en el código cambiarían (sin cambios)
npm run video-check        # muestra qué videos se procesarían (sin cambios)
npm run video-cleanup-check # muestra qué originales se borrarían (sin cambios)
```

---

## Sincronizar imágenes con datos del portafolio

Usa estos scripts para verificar que todas las imágenes en las carpetas estén registradas en `src/data/artPortfolio.ts` (y viceversa).

**Reportes de sincronización:**

```sh
# Arte tradicional: compara /public/images/art/traditionalArt con artPortfolio.ts
node scripts/sync-art-images.js

# OldArt/early paintings: compara /public/images/art/oldArt con datos
node scripts/sync-oldart-images.js

# Ver imágenes faltantes agrupadas por carpeta
node scripts/generate-updated-portfolio.js

# Generar stubs de pinturas + guía actualización → artPortfolio.UPDATES.md
node scripts/generate-artportfolio-updated.js
```

Estos scripts **nunca modifican** nada — solo reportan qué imágenes:
- Existen en la carpeta pero no están registradas en datos
- Están en datos pero la imagen no existe (referencias rotas)

**Documentación completa:** ver `scripts/README.md` para workflows, troubleshooting y guía paso a paso.

---

## Todos los comandos

```sh
# Desarrollo
npm run dev              # servidor local en localhost:3000
npm run build            # construye el sitio → carpeta /out
npm run lint             # revisa errores de código

# Imágenes
npm run webp-convert          # convierte JPG/PNG/HEIC → WebP
npm run webp-cleanup          # borra originales (JPG/PNG/HEIC) que ya tienen .webp
npm run generate-images       # regenera los JSON de galerías (pets/bodas/wildlife)
npm run refs-update           # actualiza referencias .jpg → .webp en el código

# Videos (arte tradicional)
npm run video-convert         # comprime videos y extrae poster frames
npm run video-cleanup         # borra los videos originales que ya tienen su _opt.mp4

# Previsualizaciones (no modifican nada)
npm run webp-check
npm run webp-cleanup-check
npm run refs-check
npm run video-check
npm run video-cleanup-check
```

---

## URLs del sitio

| URL | Página |
|---|---|
| `camilalonart.com` | Hub principal |
| `camilalonart.com/art` | Portafolio de arte tradicional (sitio independiente) |
| `camilalonart.com/my-art/traditional-art` | Misma página, segunda URL |
| `camilalonart.com/photography/pets` | Mascotas |
| `camilalonart.com/photography/wedding-couples` | Bodas y parejas |
| `camilalonart.com/photography/family-maternity` | Familia y maternidad |
| `camilalonart.com/photography/headshots` | Headshots |
| `camilalonart.com/my-art/wildlife-photography` | Wildlife |
| `camilalonart.com/creative-services` | Servicios creativos |

---

## Sobre la protección de imágenes

El repo es público (necesario para GitHub Pages). No es posible impedir descargas en un sitio estático. Lo que está implementado
- Marca de agua `@camilalonart` siempre visible en las pinturas abiertas
- Clic derecho deshabilitado
- Arrastrar deshabilitado
- Guarda los originales en un disco externo — solo sube las versiones WebP al repo
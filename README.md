# camilalonart.com

Sitio web portafolio construido con Next.js 14, TypeScript y Styled Components.
Alojado en GitHub Pages en [camilalonart.com](https://www.camilalonart.com).

## Temporary Coming soon screens

Edit **`src/config/sectionAvailability.ts`** only. Each of these eight entries
has its own `comingSoon` boolean: **`true` = Coming soon / Próximamente**;
**`false` = restore the original section**, including its existing SEO policy.
Keep the titles and paths in place. The abbreviated map below shows the eight
switches (do not replace the complete typed configuration with this snippet):

```ts
eventPhotography: { comingSoon: true, /* existing title and paths */ },
artCollaborations: { comingSoon: true, /* existing title and paths */ },
uxUi: { comingSoon: true, /* existing title and paths */ },
tech: { comingSoon: true, /* existing title and paths */ },
graphicRecording: { comingSoon: true, /* existing title and paths */ },
illustratedBooks: { comingSoon: true, /* existing title and paths */ },
branding: { comingSoon: true, /* existing title and paths */ },
design: { comingSoon: true, /* existing title and paths */ },
```

| Switch | Coverage |
|---|---|
| `eventPhotography` | `/photography/events/` and descendants, **not** `/art-experiences/events/` |
| `artCollaborations` | `/art/collaborations/` and descendants |
| `uxUi` | `/creative-services/ux-ui-design/`, including projects and galleries |
| `tech` | `/tech/`, including engineering, experience and courses |
| `graphicRecording` | `/creative-services/graphic-recording/` and descendants |
| `illustratedBooks` | `/my-art/childrens-book-illustrations/` and descendants |
| `branding` | `/creative-services/brand-identity/`, including projects and galleries |
| `design` | `/creative-services/` **directory only**, plus `/creative-services/brand-content/` and descendants |

Both unprefixed English and `/es/` routes use the same switches, including nested
URLs. Design does not pause art classes or override independently reopened UX/UI
or Branding. All eight start paused. Adding content does **not** reopen a section.
Original page implementations remain untouched behind the shared presentation.

Paused routes display the screen in prerendered HTML, have localized noindex
metadata, and are excluded from the sitemap. Homepage Tech links go to the
local placeholder while paused; reopening restores LinkedIn links and Tech's
existing unlisted/noindex policy.

Run `npm run check:availability` for the focused regression checks. A change
requires a **new static build and an explicitly approved deployment** to affect
the public site; editing the file alone does not update GitHub Pages.
This is **not access control or privacy**: assets, serialized content and bundles
may still be publicly downloadable, and old search caches may remain.

## Carpeta de trabajo y contenido futuro

La copia activa para continuar es **`Q:\camilalonart`**. Se incorporaron los
commits más recientes y los cambios locales de la copia de Documents sin crear
un commit nuevo ni publicar. La copia de Documents se conserva intacta como
respaldo: no sigas editando ambas ni las sincronices automáticamente.

Las siguientes skills de Scout preparan cambios **locales**. Cada una carga su
procedimiento desde `.ai/modules/`; `.ai/catalog.json` es el índice portable.
No publican, envían formularios, inventan experiencias ni eliminan originales.
Puedes indicar la skill seguida del proyecto, obra o carpeta que quieres añadir.

| Pendiente | Skill | Fuente que se editará |
|---|---|---|
| #2 Videos de proceso | `/camilalonart-process-video` | `Painting.details` en `src/data/artPortfolio.ts` y sus archivos |
| #3 Branding y contenido para marcas | `/camilalonart-design-project` | `public/images/design/projects/<branding\|content>/<slug>/project.json` |
| #4 Casos de estudio | `/camilalonart-case-study` | `caseStudy` en el proyecto existente, sin duplicarlo |
| #5 Consultas por una obra | `/camilalonart-art-inquiry` | `inquiry` en la pintura original de `artPortfolio.ts` |
| #6 Moneda y condiciones de fotografía | `/camilalonart-photo-terms` | `src/data/photographyTerms.ts` |
| #7 Galerías de eventos fotografiados | `/camilalonart-photo-event` | `src/data/eventPhotography.ts` |
| #10 Obras y detalles del archivo | `/camilalonart-art-catalog` | `collections`, `earlyFirstPaintings`, `images` y `details` |

Ejemplos de instrucciones: «`/camilalonart-case-study` añade mi rol y proceso a
Alfred con estos datos», «`/camilalonart-photo-event` prepara esta galería real»,
«`/camilalonart-art-catalog` revisa las fotos de Ruby antes de agregarlas».

### GitHub Actions and Pages skills

| Task | Skill | Scope |
|---|---|---|
| Diagnose a failed, missing, cancelled or waiting run | `/camilalonart-actions-troubleshoot` | Identify the exact SHA, run attempt and first causal error from logs; read-only first |
| Keep new work compatible with Pages | `/camilalonart-pages-preflight` | Static export, EN/ES routes, Linux asset paths, dependency reproducibility and final artifact budget |
| Create or repair a workflow | `/camilalonart-actions` | Preserve workflow ownership, PR isolation, permissions, environment and artifact handoff |
| Diagnose Pages or plan an approved release | `/camilalonart-deploy` | Artifact/deployment/live-site tracing, 404s, stale content, custom domain, HTTPS and rollback |

Examples: `/camilalonart-actions-troubleshoot` followed by the failing run URL;
`/camilalonart-pages-preflight` followed by the proposed gallery or media change;
`/camilalonart-deploy` followed by the affected live URL and expected commit.

The shared `.ai/core.txt` contract requires **every implementation skill**,
including the seven content workflows above, to apply the Pages preflight before
editing. Existing Claude commands use the same contract. No separate copy of the
checklist is maintained in each skill.

The current workflows have distinct roles: `validate.yml` checks pull requests
to `main` and manual validation; `build.yml` is a manual build only;
`deploy.yml` builds and publishes after a push to `main` or an approved manual
dispatch. A successful local build or manual build job does not mean the site
was deployed. `deploy.sh` dispatches **committed remote main**, not local changes.

Preflight preserves `npm run build` lifecycle generators and postbuild image
optimization, `npm run check:site`, the current **950,000,000-byte total export
budget**, `out/` artifact ownership, `CNAME`, and the deploy workflow's creation
of `.nojekyll` before upload. It does not bypass failed checks or guarantee that
GitHub settings, domain configuration or a future deployment will succeed.

All repository skill playbooks, catalog descriptions and command instructions
are maintained **in English**. This rule does not translate the website's
Spanish content, remove EN/ES support, or require English replies to the owner.
The skills are instructions, not new automatic jobs. They never authorize a
push, rerun, dispatch, DNS/permission change or publication by themselves.

### Qué está preparado y qué espera tus datos

**Proyectos y casos de estudio.** Las galerías vacías conservan su estado de
preparación. Un proyecto nuevo usa `project.json` con `published`, `title` y
`description` bilingües, y `order`. Alfred y Cleverlynk siguen en
`src/data/uxuiProjects.ts`, con sus IDs e imágenes actuales. En ambos formatos
puedes añadir `caseStudy` con cualquiera de estas secciones:

```ts
caseStudy: {
  role: { en: "<tu rol confirmado en inglés>", es: "<tu rol confirmado>" },
  approach: { en: "<proceso en inglés>", es: "<proceso en español>" }
}
```

También admite `problem` y `outcome`. Es un ejemplo de estructura, **no contenido
para publicar**. Las secciones ausentes no aparecen; no hace falta inventar
resultados ni métricas. El generador rechaza campos desconocidos o texto sin
su correspondiente EN/ES. `npm run generate-design-projects -- --dry-run` permite
revisar sin escribir; sin `--dry-run`, actualiza el JSON generado.

**Consultas por pinturas.** El componente ya está conectado a las fichas de obra,
pero ninguna consulta nueva se ha activado. En la pintura elegida:

```ts
inquiry: { enabled: true }
```

Esto muestra un enlace que abre un borrador de correo con el título y el enlace
EN/ES de la obra; no envía ni vende nada. Puedes añadir
`availability: { en: "...", es: "..." }` solo con información real. Omitir
`inquiry` o usar `enabled: false` lo oculta. Las obras del archivo temprano que
solo tienen visor no adquieren una página individual por añadir este campo.

**Condiciones de fotografía.** `photographyTerms` tiene entradas `pets`, `family`,
`headshots`, `wedding` y `events`, inicialmente `null`. Cada una admite `currency`
(código ISO, solo cuando esté confirmado) y textos `{ en, es }` opcionales para
`taxes`, `booking`, `delivery` y `cancellation`. Ya está conectado a las cinco
páginas. Sin datos no muestra nada; no se cambiaron precios ni promesas actuales.
La moneda aclara los precios, no los convierte. Al completar condiciones,
revisa también los paquetes, FAQ y formularios para evitar contradicciones.

**Eventos.** El modelo y las rutas ya se alimentan de `eventPhotography.ts`;
no necesitas crear componentes por evento. Añade fotos autorizadas, textos
EN/ES, categoría y slug estable. Fecha y lugar son opcionales. Usa
`isSample: false` solo para una cobertura real, nunca para renombrar un ejemplo.
Esto es el portafolio de fotografía, no el calendario de talleres de arte.

**Obras y videos pendientes.** Los inventarios son de solo lectura y distinguen
imágenes, videos, referencias ausentes y archivos disponibles sin enlazar:

```powershell
Set-Location 'Q:\camilalonart'
npm run inventory:art
npm run inventory:early-art
node scripts\sync-art-images.js --json --strict
node scripts\video-convert.js --dir "public\images\art\traditionalArt\Dear Inner Child"
```

`--strict` falla si falta cualquier referencia; no significa que el inventario
haya modificado nada. El último comando solo previsualiza y no necesita ffmpeg.
La conversión requiere ffmpeg y `--convert`; reemplazar derivados existentes
requiere además `--overwrite`. Los originales no se borran. La conversión
produce video sin audio: revisa ese requisito antes de usarla.

En la consolidación quedaron pendientes **21 videos referenciados sin archivo**,
y **6 imágenes de arte tradicional y 41 del archivo temprano sin enlazar**.
Son un inventario inicial, no una orden de publicar todo. Usa los comandos para
obtener los números actuales. No se recuperó ni inventó contenido faltante.

**Importante:** `published: false`, `isSample: true` y `noindex` no proporcionan
privacidad. Todo archivo colocado en `public` puede ser descargable al desplegar.
Conserva material no aprobado fuera de `public` y del repositorio público.

### EN/ES y revisión local

Edita la fuente compartida, no los adaptadores españoles generados. Los títulos
propios de obras, marcas y proyectos se conservan; no se inventan biografías,
materiales ni declaraciones ausentes para llenar huecos.

```powershell
npm run check:translations
npm run check:design
npm run check:content
npm run check:media
npm run build
npm run check:site
```

`check:content` cubre las consultas opcionales, las cinco páginas de condiciones
y el validador de eventos. `check:media` usa archivos temporales de prueba, no
convierte tus videos. `check:site` incluye ambos además de diseño y galerías.
El build sí regenera rutas e imágenes locales; no publica.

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

## Tienda por pais

La tarjeta **Prints y objetos con arte** en `04 / Art & experiences` abre
`/shop/` (o `/es/shop/`). El visitante elige el pais de entrega y llega a
`/shop/<slug>/`, donde puede continuar a su proveedor externo. No hay carrito,
pagos, geolocalizacion ni pedidos de impresion en esta web.

**Un solo archivo para mantener los destinos:** `src/data/shopDestinations.ts`.
Cada pais tiene `slug` (URL estable), `code`, `name.en`, `name.es` y `provider`.

- `provider: null`: muestra **Proximamente**, sin enlace externo ni compras.
- Para activar un pais, reemplaza `null` por
  `{ name: 'Nombre del proveedor', url: 'https://tu-tienda-real.example/coleccion' }`
  usando la URL real de TU tienda o coleccion, no la portada generica del proveedor.
- Para cambiar de proveedor, edita solo `name` y `url`. Para pausar, vuelve a `null`.
- Para agregar un pais, agrega una entrada con slug y codigo unicos, nombres EN/ES
  y proveedor. La lista, las paginas en ambos idiomas y los metadatos se generan
  automaticamente. No cambies un slug publicado al reemplazar el proveedor.

Ejecuta `npm run build` para actualizar la exportacion local; publica por el
proceso habitual solo cuando quieras hacer visibles los cambios. Los enlaces
deben ser HTTPS externos, sin credenciales; una configuracion invalida detiene
el build. Los paises pendientes no se indexan ni se incluyen en el sitemap.
El visitante ve el nombre y dominio del proveedor antes de salir mediante un
boton; no hay redireccion automatica ni URLs tomadas de parametros de consulta.
Verifica cobertura, catalogo, precios, impuestos, envios y devoluciones con cada
proveedor antes de activar su enlace. No guardes claves API aqui: el archivo es publico.

Los textos y las instrucciones de compra estan en `src/data/shopCopy.ts`.
Las imagenes actuales son obras de referencia, no mockups ni productos ya disponibles.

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

## Paletas de la portada

La portada usa **Negro y pigmento**: fondo negro, texto marfil y acentos de
terracota suave, ocre y salvia, con contraste sin neón. El selector está oculto,
pero su código y las trece paletas se conservan para futuros ajustes.

Al activarlo, el selector **Elige una paleta para probar / Choose a palette to try**, justo
debajo del menú de la portada, muestra trece tarjetas con muestras de color y el
fondo de cada opción. Cambian el fondo completo, los paneles y los botones, no
solo las letras. Solo afecta la portada; las fotos siguen en blanco y negro y
cada sección conserva su identidad.

Caribe, Guayaba/océano, Mango/laguna y Caribe profundo usan distintos fondos de
[esta combinación de Coolors](https://coolors.co/palette/227c9d-17c3b2-ffcb77-fef9ef-fe6d73).
Amanecer papaya, Menta/mandarina y Mar/cítricos usan
[esta otra combinación](https://coolors.co/palette/ff9f1c-ffbf69-ffffff-cbf3f0-2ec4b6).
Son variantes de dos combinaciones, no siete paletas originales diferentes.
Blanco/negro/frambuesa, Lila pop, Negro y pigmento, Noche neón, Terracota/lino y Medianoche/champaña
son propuestas propias, sin atribución a Coolors. El selector enlaza la fuente
cuando corresponde. Los tonos del texto se ajustan para mantener el contraste;
las muestras conservan los colores originales de cada combinación.

En `src/data/homePalettes.ts`, `homeAppearance.defaultPalette` está en `'noir'` y
`homeAppearance.showPaletteSelector` en `false`. Mientras esté oculto, siempre se
usa la paleta configurada, ignorando elecciones antiguas guardadas en el
navegador. Para volver a probar opciones, cambia `showPaletteSelector` a `true`;
las preferencias de prueba se guardan bajo `camilalonart.home-palette`. Ocultarlo
no borra esa preferencia. Recompila para ver los cambios y publica cuando estén
listos. Este ajuste controla la presentación, no el acceso a contenido privado.

La primera visita también muestra una pequeña tarjeta de idioma. La selección
se recuerda en `locale`; después puedes cambiarla desde el menú. Una URL inglesa
o española explícita conserva su idioma y no se redirige automáticamente.

## Fotografia de eventos: editar en un solo archivo

La seccion `/photography/events/` y sus galerias se mantienen en
**`src/data/eventPhotography.ts`**. No hace falta editar componentes ni crear rutas
para agregar otro evento.

1. Guarda las fotos WebP en `public/images/events/<nombre-del-evento>/`.
2. Copia o reemplaza un objeto de `events`. Usa un `slug` unico y estable
   (sin espacios; `gallery` esta reservado).
3. Edita `title`, `summary` y `description` en `en` y `es`; `date` y `location`
   son opcionales. La fecha usa `YYYY-MM-DD`.
4. Cambia `cover` y `photos`: cada foto lleva `src` y un `alt` descriptivo en ambos
   idiomas. `position` permite ajustar el encuadre de una portada.
5. Usa una categoria de `categories`, o agrega otra en ese mismo archivo.
   El filtro y los tipos de cobertura se actualizan automaticamente.
6. Cambia `isSample` a `false` cuando sea un evento real listo para mostrar.
   Ejecuta `npm run build` y `npm run check:site`.

La portada (`hero`), los textos, FAQ, pasos, asunto de correo y numero de historias
destacadas (`featuredCount`) tambien viven en ese archivo. El orden de `events`
define el orden de las historias; la galeria muestra todas.

La sección cubre **charlas y conferencias**, **celebraciones**, **encuentros y
comunidad**, y **arte y cultura**. Usa `conferences`, `celebrations`,
`brand-community` o `creative` como categoría. Los identificadores anteriores se
conservan para no romper galerías existentes.

La portada es fotográfica, con navegación transparente sobre la imagen y un
archivo filtrable de eventos. `featuredCount` limita las galerías reales después
de filtrar y ordenar. Los ejemplos (`isSample: true`) quedan en un panel cerrado,
separados del portafolio, y no forman parte del listado estructurado de trabajos
publicados. Un evento real no enlaza a un ejemplo como su siguiente galería.
La planificación y las preguntas están plegadas para dar prioridad al portafolio.
Actualiza también `copy.en.heroCaption` y `copy.es.heroCaption` cuando cambies la
foto de portada; no presentes las imágenes de encuentros creativos como
fotografías de conferencias o clientes distintos.

Cada registro genera `/photography/events/<slug>/` y su version `/es/`.
Los ejemplos usan fotos existentes del sitio, estan identificados como ejemplos
y no se incluyen en el sitemap. La seccion y su galeria se indexan cuando hay al
menos un evento real; cada ejemplo sigue siendo `noindex`. Esto **no es privacidad
ni control de acceso**: no agregues fotos que no tengas permiso de publicar.

El contacto abre un borrador en Gmail o en la aplicacion de correo, y permite
copiar la direccion. No envia mensajes ni confirma reservas automaticamente.

## Wildlife: galería personal y subcolecciones

`/my-art/wildlife-photography/` muestra la galería directamente. El enlace anterior
`/my-art/wildlife-photography/gallery/` sigue funcionando con las mismas fotos,
filtros y visor. Ambas páginas tienen versión en español.

Las fotos se guardan en `public/images/wildlife/gallery/`. El catálogo editable
es **`src/data/wildlifeCatalog.json`**; no hace falta modificar componentes.

1. Añade fotos WebP a esa carpeta y ejecuta
   `node scripts/generateImageList.js --only=wildlife` para actualizar la lista.
2. En `collections`, agrega subcolecciones con un `id` único y título `en`/`es`.
   Ya existen `birds`, `insects`, `mammals` y `other`. `all` y `unclassified` están
   reservados para los filtros de todas las fotos y sin clasificar.
3. En `photos`, usa el **nombre exacto del archivo WebP**, incluida su extensión.
   Una foto puede pertenecer a varias colecciones sin duplicar el archivo:

   ```json
   "2M7A1626.webp": {
     "collections": ["insects"],
     "animal": { "en": "Butterfly", "es": "Mariposa" },
     "alt": {
       "en": "Orange and black butterfly on a green leaf",
       "es": "Mariposa naranja y negra sobre una hoja verde"
     }
   }
   ```

4. Campos opcionales: `title`, `animal`, `location`, `caption` y `alt` son objetos
   con texto `en` y `es`; `camera` y `lens` son textos con el modelo real del equipo.
   `date` es la fecha real de captura en formato `YYYY-MM-DD`; también es opcional.
   Omite cualquier dato que no conozcas: no uses cadenas vacías ni valores inventados.
   El visor solo muestra los campos presentes. El lugar puede ser general;
   evita publicar ubicaciones precisas de fauna sensible.
5. Si una foto no tiene entrada o no tiene `collections`, sigue visible en
   **Todas** y **Sin clasificar**. Solo se clasificó una primera selección
   revisada visualmente; no se adivinaron cámara, lente ni ubicación.
6. Al borrar o renombrar una foto, actualiza también su entrada y regenera la lista.
   Los nombres inexistentes, colecciones inválidas y campos mal escritos hacen
   fallar la compilación con un mensaje.
7. Ejecuta `npm run build` y `npm run check:site`, revisa localmente y publica
   cuando estés lista.

El catálogo es público al desplegar, igual que las fotos. No contiene un sistema
de borradores privados. Los antiguos ejemplos de `photoDetails.json`, con nombres
JPG y descripciones no verificadas, **no se utilizan**.

## Ordenar las galerías

El selector **Ordenar por / Sort by** conserva el orden original por defecto.
Permite invertirlo y ordenar por nombre de archivo, título, pie de foto, fecha, año, lugar,
animal, cámara, lente, colección, técnica o proporción de imagen, según los datos
reales de cada galería. Las opciones aparecen solo si sirven para comparar:
un campo ausente en todas las fotos o idéntico en todas no genera una opción.
Las galerías de una sola imagen no necesitan selector.

Los valores desconocidos quedan al final en ambas direcciones; los empates
conservan el orden original. El nombre del archivo usa orden natural (2 antes
que 10), no se interpreta como fecha. No se usa la fecha de modificación ni se
inventa EXIF. Ordenar no modifica archivos ni catálogos: es una elección temporal
del visitante, compatible con filtros, paginación y navegación del visor.

En Wildlife, completa los campos opcionales de `wildlifeCatalog.json` para
habilitar las opciones correspondientes. En fotografía cotidiana y Diseño,
fecha y lugar pertenecen a la colección o proyecto, no se atribuyen a cada foto.
Las proporciones se obtienen de las dimensiones reales de las imágenes.
La galería general de pinturas conserva sus opciones existentes de año y colección.

Para nuevas galerías, reutiliza `GallerySorting.tsx` con un adaptador explícito
a `GallerySortMetadata`; no uses textos alternativos genéricos como títulos.
Cada sección conserva su propia paleta y tipografía.

## Colaboraciones artísticas

La sección está en `/art/collaborations/` y `/es/art/collaborations/`,
accesible desde el menú del portafolio de arte. Tiene tres formatos:
**portadas de libros**, **portadas musicales** y **revistas y escritos**.

La única fuente de proyectos es `collaborations` en `src/data/artPortfolio.ts`.
El orden dentro de cada formato sigue el orden del arreglo. No hay proyectos
de ejemplo publicados: las categorías vacías muestran «En preparación».

Para agregar una colaboración real:

1. Añade un `id` estable y un `type`: `book-cover`, `album-art` o `editorial`.
2. Completa `title` y `description`, ambos con `{ en, es }`. Conserva los títulos
   propios oficiales; no es necesario traducir el nombre de una canción o libro.
3. En `images`, añade cada imagen WebP autorizada con `src`, `width`, `height`
   y `alt: { en, es }`. Usa las dimensiones reales del archivo: las portadas
   verticales, cuadrados musicales y páginas horizontales se muestran completas,
   sin recortes. Se pueden ampliar; si hay varias, el visor navega dentro del proyecto.
   Usa `images: []` para un escrito que no tenga imágenes.
4. Los campos opcionales son `credits: [{ name, role: { en, es } }]`,
   `publication`, `year`, `excerpt: { en, es }` y `externalUrl` (HTTPS).
   Añade solo datos verificados y textos que tengas autorización para reproducir.
5. Para enlazar la pintura original, añade
   `painting: { collectionId: "...", paintingId: "..." }` con sus IDs existentes.
   El título y el enlace se obtienen del catálogo; no dupliques la pintura.

No hay que crear rutas ni editar componentes por cada proyecto. Los metadatos,
las tres secciones y sus enlaces EN/ES se actualizan desde esos datos.
Mientras no haya proyectos, la página es accesible pero tiene `noindex` y no
aparece en el sitemap; esto **no** es privacidad ni control de acceso.
El catálogo y sus archivos se vuelven públicos al publicar el sitio.

## Fotografía cotidiana: colecciones automáticas

La sección **Everyday Photography / Fotografía cotidiana** se alimenta de carpetas,
sin editar componentes ni registrar manualmente cada foto:

```text
public/images/everyday/collections/
├── small-details/                 ← publicada con una fotografía real
│   ├── collection.json
│   └── A7T04551.webp
├── by-the-water/                  ← publicada con la foto existente del bote
│   ├── collection.json
│   └── A7T02673.webp
├── street-photography/            ← borrador vacío
│   └── collection.json
├── colombia/                      ← borrador vacío
│   └── collection.json
├── vancouver/                     ← borrador vacío
│   └── collection.json
└── shipwrecks/                    ← borrador vacío
    └── collection.json
```

### Agregar una colección

1. Copia una carpeta borrador, por ejemplo `street-photography`, dentro de
   `public/images/everyday/collections/` y ponle un nombre nuevo, como `rainy-days`.
   El nombre de la carpeta es el **slug** de su URL: solo letras minúsculas ASCII,
   números y guiones entre palabras. No uses espacios, tildes, guiones consecutivos,
   ni los nombres reservados `__empty`, `gallery`, `all` o `index`.
2. Edita su `collection.json`. Este es un ejemplo **mínimo completo** de borrador;
   no necesita fotos, portada, ubicación ni fecha ficticias:

   ```json
   {
     "published": false,
     "title": { "en": "Rainy days", "es": "Días de lluvia" },
     "description": {
       "en": "Everyday details observed on rainy days.",
       "es": "Detalles cotidianos observados en días de lluvia."
     },
     "order": 60
   }
   ```

3. Agrega fotografías **WebP estáticas** a esa carpeta. Puedes usar subcarpetas,
   por ejemplo `rainy-days/walk/photo2.webp`. Guarda los originales fuera del
   repositorio y convierte antes de agregarlos: no se aceptan JPG, PNG, GIF,
   animaciones ni archivos con una extensión WebP falsa. No agregues otros
   archivos auxiliares dentro de las colecciones.
4. Cuando las fotos y los textos estén listos, cambia `published` a `true`.
   Una colección publicada debe contener al menos una foto válida.
5. Ejecuta `npm run build` y después `npm run check:site`; publica el nuevo
   resultado estático según el flujo habitual.

También puedes completar directamente los borradores `street-photography`,
`colombia`, `vancouver` y `shipwrecks`. No contienen galerías inventadas.
`small-details` reutiliza una foto existente de una flor morada entre hojas y
hierba, y `by-the-water` una foto existente de un bote naranja sobre el agua.
Los originales no se eliminan. No se asignan ubicaciones ni fechas inventadas.

### Portada, orden y textos de cada fotografía

Las fotos se descubren **automáticamente**, también dentro de subcarpetas. No hay
que mantener una lista obligatoria. El orden es natural y determinista por ruta:
`photo1.webp`, `photo2.webp`, `photo10.webp`. Para cambiarlo, renombra los archivos
con prefijos numéricos. La primera foto es la portada por defecto.

`order` es un entero obligatorio: números menores muestran primero la colección;
los empates se resuelven por slug en orden natural. Puedes cambiar la portada con
`cover`, siempre una ruta relativa a la carpeta de la colección. Ejemplo completo
para una carpeta que **ya contiene** `photo1.webp` y `walk/photo2.webp`:

```json
{
  "published": true,
  "title": { "en": "Rainy days", "es": "Días de lluvia" },
  "description": {
    "en": "Everyday details observed on rainy days.",
    "es": "Detalles cotidianos observados en días de lluvia."
  },
  "order": 60,
  "cover": "walk/photo2.webp",
  "photos": {
    "photo1.webp": {
      "alt": {
        "en": "Raindrops on a window.",
        "es": "Gotas de lluvia sobre una ventana."
      }
    },
    "walk/photo2.webp": {
      "alt": {
        "en": "A reflection in a puddle on the pavement.",
        "es": "Un reflejo en un charco sobre el pavimento."
      },
      "caption": {
        "en": "A pause during a rainy walk.",
        "es": "Una pausa durante un paseo bajo la lluvia."
      }
    }
  }
}
```

Adapta los textos del ejemplo a lo que realmente muestran tus fotos. `photos` es
un mapa **opcional** de nombres de archivo, no una lista de selección: las fotos
sin entrada también se incluyen. Cada entrada que agregues debe tener `alt.en`
y `alt.es`; `caption` es opcional, pero si existe necesita ambos idiomas.
Si no hay entrada, se usa el título localizado de la colección más el número de
foto. **Recomendación de accesibilidad:** escribe un `alt` descriptivo y veraz en
ambos idiomas, en vez de depender de ese texto genérico.

Otros campos opcionales:

- `location`: texto bilingüe, por ejemplo `{ "en": "Vancouver", "es": "Vancouver" }`,
  solo si esa ubicación es real para la colección.
- `date`: fecha real y estricta `YYYY-MM-DD`, por ejemplo `"2026-12-08"`.
- Omite los campos opcionales que no correspondan; no pongas cadenas vacías ni
  `null`. El generador produce `null` cuando corresponde en sus datos de salida.

`title`, `description` y cualquier texto opcional presente requieren `en` y `es`
no vacíos. Los dos idiomas comparten fotos, slug y orden. Los nombres de fotos
pueden contener espacios y caracteres como `ñ`: sus URLs se codifican
automáticamente. En JSON usa `/` para subcarpetas incluso en Windows. No uses
rutas absolutas, URLs, `..`, barras invertidas ni `:`, `?` o `#` en las rutas.
Los nombres que colisionan por mayúsculas/minúsculas o normalización Unicode se
rechazan; los nombres de portada y las claves de `photos` deben coincidir
exactamente, incluidas las mayúsculas.

### Regenerar, probar y publicar

```sh
npm run generate-everyday-collections  # valida carpetas y regenera datos
npm run check:everyday                # pruebas aisladas + comprueba datos vigentes
npm run dev                          # regenera colecciones, idiomas e imágenes
npm run build                        # mismo preprocesado + exportación estática
npm run check:site                   # incluye check:everyday y revisa el sitio exportado
```

`predev` y `prebuild` ejecutan en este orden: colecciones → rutas localizadas →
imágenes adaptativas. Si agregas, renombras o borras carpetas/fotos mientras el
servidor está abierto, **detén y reinicia `npm run dev`** para actualizar todos los
datos y las rutas; el script no observa cambios continuamente. Para regenerar
solo los datos usa `npm run generate-everyday-collections`. Después de renombrar o
eliminar fotos, actualiza sus referencias opcionales en `cover` y `photos`.
Eliminar una carpeta elimina su colección al regenerar. Cambiar un slug cambia
la URL y no crea una redirección automática.

Las portadas y las fotos de cada colección conservan su proporción original:
puedes mezclar verticales, horizontales y cuadradas sin recortes ni medidas
manuales. El generador lee las dimensiones de cada archivo; las nuevas colecciones
reciben automáticamente sus rutas EN/ES y sus enlaces en el índice.

La vista previa `npm run dev` usa el servidor de desarrollo sin `output: export`
para evitar un error de Next.js 14 con `dynamicParams: false`. `npm run build`
mantiene la exportación estática a `out/` para GitHub Pages; no cambia el hosting.

**No edites `src/data/everydayPhotography.generated.json`**: se sobrescribe.
`src/data/everydayPhotography.ts` contiene los tipos y exportaciones para la
interfaz; no es el lugar para agregar fotos. La fuente de contenido es cada
`collection.json` junto a sus archivos WebP. El generador comprueba también los
borradores y detiene el build ante errores con su ruta y campo: JSON inválido,
campos desconocidos, traducciones ausentes, fechas imposibles, portada o claves
que apuntan a fotos inexistentes, imágenes dañadas, formatos no admitidos y
enlaces simbólicos/junctions. No sigue enlaces fuera de la raíz.

Solo las colecciones con `published: true` llegan al JSON generado y a la galería.
Si todas son borradores (o la raíz está vacía), la lista publicada puede estar
vacía: la página muestra un estado vacío, no una galería ficticia.
Las colecciones publicadas y el índice entran automáticamente al sitemap en ambos
idiomas. Si no queda ninguna publicada, el índice queda `noindex`; el placeholder
técnico `__empty` devuelve contenido de página no encontrada y nunca entra al sitemap.

URLs:

- Índice inglés: `/my-art/everyday-photography/`.
- Índice español: `/es/my-art/everyday-photography/`.
- Colección: `/my-art/everyday-photography/<slug>/` y
  `/es/my-art/everyday-photography/<slug>/`.

**Importante: un borrador no es privado.** Todo lo que esté bajo `public/`,
incluidos sus archivos `collection.json` y fotos, puede publicarse y descargarse
por URL aunque `published` sea `false`. No guardes allí imágenes confidenciales,
sin autorización o todavía no autorizadas para difusión. Usa una carpeta externa
para preparar material privado.

GitHub Pages es un alojamiento estático: agregar carpetas o cambiar metadatos no
actualiza el sitio desplegado hasta **recompilar y volver a publicar**. No hace
falta un servidor, un CMS ni cambiar componentes.

## Diseño: proyectos por carpeta

El hub `/creative-services/` presenta tres mundos visuales: branding editorial,
contenido para marcas cálido y colorido, y UX/UI oscuro y técnico. Las tres
ilustraciones abstractas del hub son originales y decorativas; no representan
clientes ni trabajos realizados. Las colecciones sin fotos muestran un estado
vacío real, sin proyectos ficticios.

### Agregar un proyecto sin tocar componentes

```text
public/images/design/projects/
├── branding/your-brand-project/project.json
├── content/your-content-project/project.json
└── ux/your-digital-project/project.json
```

1. Copia la plantilla de la categoría correspondiente y cambia el nombre de su
   carpeta. Ese nombre será el **slug**: letras ASCII minúsculas, números y guiones
   simples; no uses `__empty`, `gallery`, `all` ni `index`. En UX tampoco reutilices
   los slugs existentes `alfred` o `cleverlynk`.
2. Edita `project.json`. Las plantillas están en `published: false`, no contienen
   fotos y nunca se muestran como trabajos reales. Ejemplo mínimo:

   ```json
   {
     "published": false,
     "title": { "en": "Your project title", "es": "El título de tu proyecto" },
     "description": {
       "en": "Describe the actual work, your role and the images you will publish.",
       "es": "Describe el trabajo real, tu participación y las imágenes que publicarás."
     },
     "order": 10
   }
   ```

3. Reemplaza los textos por información real en **ambos idiomas**. Añade tus fotos
   o capturas **WebP estáticas** en la misma carpeta (o en subcarpetas). No añadas
   stock, nombres de clientes, resultados, fechas ni ubicaciones inventados.
4. Cambia `published` a `true` solamente cuando los textos y al menos una imagen
   estén listos y tengas autorización para publicarlos.
5. Regenera los datos, recompila y publica mediante el flujo habitual. No hace
   falta registrar páginas ni mantener una lista manual de fotos.

El generador comparte las convenciones y la validación de metadatos con las
colecciones de fotografía cotidiana. Descubre las fotos automáticamente y las
ordena naturalmente (`01.webp`, `02.webp`, `10.webp`). La primera es la portada.
`order` es un entero obligatorio; los valores menores aparecen primero dentro de
cada categoría. Los proyectos UX/UI anteriores se conservan antes de los nuevos.

Campos opcionales de `project.json`:

- `cover`: ruta relativa de una foto existente, por ejemplo `"details/02.webp"`.
- `location`: objeto `{ "en": "...", "es": "..." }`, solo si corresponde.
- `date`: fecha real `YYYY-MM-DD`, solo si se conoce.
- `photos`: mapa opcional de rutas relativas, para textos alternativos y pies:

  ```json
  {
    "photos": {
      "details/02.webp": {
        "alt": {
          "en": "Describe what this image actually shows.",
          "es": "Describe lo que realmente muestra esta imagen."
        },
        "caption": {
          "en": "Optional context for this image.",
          "es": "Contexto opcional de esta imagen."
        }
      }
    }
  }
  ```

El fragmento anterior se agrega al objeto completo, no lo reemplaza. Las fotos
sin entrada en `photos` también se incluyen y usan título + número como `alt`;
se recomienda escribir descripciones específicas. `alt` necesita ambos idiomas;
si agregas `caption`, también. Omite campos opcionales ausentes, no uses `null`
ni textos vacíos. Las rutas JSON usan `/` incluso en Windows, respetan mayúsculas
y no admiten URLs, `..`, rutas absolutas ni enlaces simbólicos. Los nombres con
espacios o `ñ` se codifican automáticamente. Solo se permiten imágenes WebP y
`project.json`; guarda originales y archivos de trabajo fuera de estas carpetas.

### Comandos y URLs

```sh
node scripts/generate-design-projects.cjs  # valida fuentes y regenera solo diseño
node scripts/check-design-projects.cjs     # pruebas aisladas + datos actualizados
npm run build                             # recompila el sitio y los dos idiomas
npm run check:site                         # revisa la exportación antes de publicar
```

La generación de diseño debe ejecutarse **antes** de `generate-locales` y de
`generate-responsive-images` en `predev` y `prebuild`. Si agregas, renombras o
eliminas fotos/carpetas con el servidor abierto, reinicia el desarrollo: no hay
observador de carpetas. Actualiza `cover` y las claves de `photos` al renombrar.
Cambiar una carpeta cambia su URL; no crea redirecciones automáticamente.

| Carpeta | Servicio | Galería y detalle |
|---|---|---|
| `branding` | `/creative-services/brand-identity/` | `/creative-services/brand-identity/projects/<slug>/` |
| `content` | `/creative-services/brand-content/` | `/creative-services/brand-content/projects/<slug>/` |
| `ux` | `/creative-services/ux-ui-design/` | `/creative-services/ux-ui-design/projects/<slug>/` |

Quita `<slug>/` para abrir la galería completa; agrega `/es` al inicio para
español. Las URLs anteriores de servicios, las imágenes de Alfred/Cleverlynk y
sus visores siguen funcionando. Los proyectos anteriores de UX/UI conservan sus
textos en `src/data/uxuiProjects.ts`; sus imágenes se leen desde
`public/images/uxuidesign/`. Para **nuevos** proyectos usa el flujo por carpeta.

No edites `src/data/designProjects.generated.json`: se sobrescribe.
`src/data/designProjects.ts` contiene los tipos (`DesignProjectSource` documenta
el JSON) y los helpers de rutas. Las fotos conservan dimensiones reales; todos
los proyectos usan `SecureImage`. Solo los publicados alimentan las galerías,
los detalles y el sitemap. Las galerías vacías quedan `noindex`; el slug técnico
`__empty` permite exportar un catálogo vacío y devuelve una página no encontrada.

**Un borrador no es privado:** `public/` puede publicarse íntegramente, incluidos
JSON e imágenes no listados. No guardes material confidencial o sin autorización.
La publicación cambia solo después de recompilar y desplegar.

## Ilustración de libros infantiles

La sección `/my-art/childrens-book-illustrations/` y su versión `/es/` incluyen
portada, catálogo con búsqueda/filtros/orden, proceso, preguntas y contacto.
Cada libro o proyecto tiene su propia URL, ficha, galería ampliable y navegación.
El catálogo real se edita en **`src/data/illustrationBooks.ts`**; los textos de la
sección están en `childrensIllustration.ts` e `illustrationBookCopy.ts`.

Para añadir un libro sin cambiar el diseño:

1. Guarda imágenes WebP autorizadas en `public/images/illustration/<proyecto>/`.
2. Agrega un registro a `illustrationBooks` con `id`, `category`, `title`,
   `description`, `role`, `kind` e `images`. `title`, `description` y `role`
   son objetos `{ en: "...", es: "..." }`.
3. Define `kind` como `personal` o `commissioned`, según corresponda. No presentes
   estudios personales como encargos de clientes.
4. Agrega al menos una entrada en `images`: `src` con la ruta
   `/images/illustration/<proyecto>/<imagen>.webp` y `alt` descriptivo bilingüe.
   Las dimensiones reales se obtienen del manifiesto de imágenes, no se escriben
   a mano. `caption` es opcional y bilingüe.
5. Ejecuta `npm run build` (regenera imágenes y rutas) y `npm run check:site`.
   Revisa localmente antes de autorizar un despliegue. No hay que registrar rutas
   en español, sitemap, metadatos ni tarjetas manualmente.

Plantilla para un libro real; sustituye todos los textos y rutas indicados antes
de añadirla al array. No se incluye ningún libro ficticio en el catálogo:

```typescript
{
  id: 'id-de-tu-libro',
  category: 'picture-book',
  kind: 'personal',
  title: { en: 'REAL ENGLISH TITLE', es: 'TÍTULO REAL' },
  description: { en: 'REAL PROJECT DESCRIPTION', es: 'DESCRIPCIÓN REAL DEL PROYECTO' },
  role: { en: 'YOUR ACTUAL ROLE', es: 'TU ROL REAL' },
  cover: '/images/illustration/id-de-tu-libro/cover.webp',
  images: [
    {
      src: '/images/illustration/id-de-tu-libro/cover.webp',
      section: 'cover',
      alt: { en: 'DESCRIBE THE REAL COVER', es: 'DESCRIBE LA PORTADA REAL' },
    },
    {
      src: '/images/illustration/id-de-tu-libro/spread-01.webp',
      section: 'pages',
      alt: { en: 'DESCRIBE THE REAL SPREAD', es: 'DESCRIBE LA DOBLE PÁGINA REAL' },
    },
  ],
}
```

`id` es único y estable, en minúsculas con guiones; no uses `all`, `gallery`,
`index` ni `__empty`. Genera `/my-art/childrens-book-illustrations/<id>/` y
`/es/my-art/childrens-book-illustrations/<id>/`.

- `category`: `picture-book` (libro álbum), `illustrated-story` (historia ilustrada)
  o `characters` (personajes). Los filtros solo muestran categorías presentes.
- `cover`: opcional; debe ser una imagen del mismo registro. Si lo omites, se usa
  la primera imagen.
- `images[].section`: `cover`, `pages`, `characters` o `process`. El valor
  predeterminado es `pages`; los filtros permiten separar portada, interiores,
  personajes y bocetos. El orden del array es el orden de lectura inicial.
- `author`, `publisher`: nombres reales; no se atribuye autoría por defecto.
- `year`: año real, `ageRange`: lectores/edades en ambos idiomas,
  `languages`: lista de nombres de idiomas.
- `synopsis`, `credits`, `rights`: textos opcionales bilingües. Se ocultan si no
  existen. Usa `rights` para los créditos o permisos que corresponda mostrar.
- `links`: lista opcional de `{ label: { en, es }, url }` para editorial, librería
  o información del libro. Solo se aceptan URLs HTTPS sin credenciales.

El catálogo conserva el orden del array; el visitante puede buscar, filtrar y
ordenar según los metadatos disponibles. El visor sigue el orden visible y
conserva la ilustración abierta al cambiar de idioma.

Mientras `illustrationBooks` esté vacío, la página muestra un estado honesto de
preparación y queda `noindex`; el placeholder técnico `__empty` devuelve contenido
de no encontrado y no entra en el sitemap. Al añadir libros reales, se activan
automáticamente sus metadatos y enlaces públicos. Datos inválidos, imágenes sin
dimensiones, rutas repetidas o enlaces inseguros interrumpen la compilación.

**No es un sistema de borradores privados:** todo registro añadido está listo
para mostrarse en el siguiente despliegue y todo archivo en `public/` es público.
No agregues libros/clientes ficticios ni material sin permiso. Prepara manuscritos,
contratos y obras confidenciales fuera del repositorio.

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
- Design (Branding, Content for brands, UX/UI)

**Secciones escondidas actuales:**
- Digital Art
- Graphic Recording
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
| `camilalonart.com/photography/events` | Fotografia de eventos |
| `camilalonart.com/photography/events/gallery` | Historias de eventos y filtro por categoria |
| `camilalonart.com/photography/events/<slug>` | Galeria individual generada desde los datos |
| `camilalonart.com/my-art/wildlife-photography` | Wildlife |
| `camilalonart.com/creative-services` | Directorio de diseño |
| `camilalonart.com/creative-services/brand-identity` | Branding e identidad visual |
| `camilalonart.com/creative-services/brand-content` | Creación de contenido para marcas |
| `camilalonart.com/creative-services/ux-ui-design` | Portafolio de UX/UI |

### Diseño

La entrada de Diseño en Inicio abre un directorio con tres subpáginas: Branding,
Contenido para marcas y UX/UI. Conserva las URLs existentes; las versiones en
español usan el prefijo `/es/`.

- Textos y servicios EN/ES: `src/data/designServices.ts`.
- Directorio y páginas de servicio: `src/components/design/DesignPages.tsx`.
- Navegación compartida, con menú móvil: `src/components/design/DesignNav.tsx`.
- Los proyectos y formularios existentes de UX/UI se conservan. Sus datos siguen
  en `src/data/uxuiProjects.ts`.
- Las piezas tipográficas de Branding y Contenido son conceptos visuales, no
  casos de clientes. El contacto abre un borrador de correo sin enviarlo.

---

## Sobre la protección de imágenes

El repo es público (necesario para GitHub Pages). No es posible impedir descargas en un sitio estático. Lo que está implementado
- Marca de agua `@camilalonart` siempre visible en las pinturas abiertas
- Clic derecho deshabilitado
- Arrastrar deshabilitado
- Guarda los originales en un disco externo — solo sube las versiones WebP al repo
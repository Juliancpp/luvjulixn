# Julián Díaz | Soluciones digitales para empresas

Sitio profesional estático de Julián Díaz, enfocado en software a medida, automatización, inteligencia artificial aplicada, backend, sistemas web y Linux para pequeñas y medianas empresas.

## Stack

- React 19
- TypeScript
- Vite
- TanStack Router con rutas hash para GitHub Pages
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Instalación

```bash
npm ci
```

## Desarrollo local

```bash
npm run dev
```

La aplicación usa hash routing. Las rutas locales funcionan como:

- `/#/`
- `/#/proyectos`
- `/#/proyectos/deteccion-control-vehicular`
- `/#/sobre-mi`
- `/#/contacto`

## Build

```bash
npm run build
```

El build genera la carpeta `dist`, lista para GitHub Pages.

## Validación

```bash
npm run typecheck
npm run lint
```

## Estructura básica

- `src/routes/`: rutas de TanStack Router.
- `src/components/site/`: componentes del sitio.
- `src/components/ui/`: componentes UI base.
- `src/lib/projects.ts`: proyectos y casos de estudio.
- `src/lib/contact.ts`: WhatsApp y mensaje predeterminado.
- `src/lib/site-config.ts`: configuración global del sitio, navegación, SEO base y redes.
- `src/lib/content.ts`: contenido editorial reutilizable.
- `src/styles.css`: tokens visuales, Tailwind y estilos globales.

## Editar proyectos

Los proyectos viven en `src/lib/projects.ts`. Cada proyecto puede incluir problema, contexto, objetivos, solución, proceso, arquitectura, funcionalidades, decisiones, retos, aprendizajes, tecnologías, enlaces y filtros.

No agregues clientes, métricas o testimonios sin datos confirmados.

## Editar enlaces sociales

Los enlaces globales están en `src/lib/site-config.ts`.

Pendientes por confirmar:

- GitHub
- LinkedIn
- Correo público
- URL canónica final del sitio

Los enlaces vacíos no se renderizan.

## Modificar WhatsApp

El número y mensaje base están en `src/lib/contact.ts`.

Número actual:

```ts
593962927245;
```

Mensaje actual:

```txt
Hola Julián, visité tu sitio web y me gustaría conversar sobre una solución tecnológica para mi negocio.
```

Todos los CTAs de WhatsApp usan `createWhatsAppUrl()`.

## GitHub Pages

El sitio usa Vite `base` desde la variable:

```bash
VITE_BASE_PATH=/NOMBRE-DEL-REPOSITORIO/
```

Para un dominio personalizado:

```bash
VITE_BASE_PATH=/
```

El workflow `.github/workflows/deploy.yml` usa `npm ci`, ejecuta `npm run build`, sube `dist` como artefacto de Pages y despliega con `actions/deploy-pages`.

Si publicas en GitHub Pages de repositorio, configura la variable del repositorio `VITE_BASE_PATH` si necesitas sobrescribir el valor automático.

## Dominio personalizado

Cuando exista un dominio confirmado:

1. Configura GitHub Pages con el dominio.
2. Define `VITE_BASE_PATH=/`.
3. Agrega el dominio canónico definitivo en `index.html` o en una configuración de build documentada.
4. Si corresponde, agrega `public/CNAME`.

## Fotografía

Actualmente existe un placeholder elegante. Reemplaza el bloque visual en:

- `src/routes/index.tsx`
- `src/routes/sobre-mi.tsx`

Cuando exista una fotografía profesional, ubícala en `public/` y usa un `alt` descriptivo.

## Tipografía

La identidad define Satoshi para títulos e Inter para textos. No se incluye Satoshi porque requiere licencia.

Temporalmente se usa:

- Inter para texto.
- Space Grotesk como fallback de títulos.

Cuando exista licencia de Satoshi, agrega los archivos de fuente y actualiza `--font-display` en `src/styles.css`.

## Pendientes

- Confirmar URLs oficiales de GitHub y LinkedIn.
- Confirmar correo público, si se desea mostrar uno.
- Confirmar dominio final para canonical y Open Graph absoluto.
- Reemplazar fotografía profesional.
- Reemplazar o ampliar galería real de proyectos cuando existan imágenes confirmadas.

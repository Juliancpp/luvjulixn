# Julián Díaz | Soluciones digitales para empresas

Sitio profesional estático de Julián Díaz, enfocado en software a medida, automatización, inteligencia artificial aplicada, backend, sistemas web y Linux para pequeñas y medianas empresas.

Dominio oficial: `https://luvjulixn.com`

## Datos oficiales

- Nombre: Julián Díaz
- Slogan: Building Better Business Systems
- Repositorio: `https://github.com/Juliancpp/luvjulixn`
- GitHub: `https://github.com/Juliancpp`
- LinkedIn: `https://www.linkedin.com/in/julian-diaz-672321174/`
- Instagram: `https://www.instagram.com/luvjulixn/`
- Correo: `julian@luvjulixn.com`

Estos datos se centralizan en `src/lib/site-config.ts`. Los datos de WhatsApp y el mensaje predeterminado se gestionan en `src/lib/contact.ts`.

## Stack

- React 19
- TypeScript
- Vite
- TanStack Router con Hash Router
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

Rutas principales:

- `/#/`
- `/#/proyectos`
- `/#/proyectos/sistema-inteligente-deteccion-control-vehicular`
- `/#/proyectos/plataforma-digital-fundacion-adopcion-animal`
- `/#/proyectos/sistema-firma-digital`
- `/#/proyectos/plataforma-gestion-eventos`
- `/#/sobre-mi`
- `/#/contacto`

Las secciones internas de Inicio usan búsquedas dentro del hash para evitar conflictos con TanStack Router:

- `/#/?seccion=inicio`
- `/#/?seccion=soluciones`
- `/#/?seccion=como-trabajo`

## Validación

```bash
npm run typecheck
npm run lint
npm run build
```

## Estructura básica

- `src/routes/`: rutas de TanStack Router.
- `src/components/site/`: componentes del sitio.
- `src/components/ui/`: componentes UI base.
- `src/lib/projects.ts`: proyectos y casos de estudio.
- `src/lib/contact.ts`: WhatsApp y mensaje predeterminado.
- `src/lib/site-config.ts`: configuración global, redes, dominio, SEO base e imagen personal.
- `src/lib/content.ts`: contenido editorial reutilizable.
- `src/styles.css`: tokens visuales, Tailwind y estilos globales.
- `public/images/julian-diaz.jpg`: fotografía oficial.
- `public/images/julian-diaz.webp`: versión WebP optimizada.

## Editar proyectos

Los proyectos viven en `src/lib/projects.ts`. Cada proyecto puede incluir problema, contexto, objetivos, solución, proceso, arquitectura, funcionalidades, decisiones, retos, aprendizajes, tecnologías, enlaces y filtros.

No agregues clientes, métricas o testimonios sin datos confirmados.

## Fotografía

La fotografía oficial está en:

```txt
public/images/julian-diaz.jpg
public/images/julian-diaz.webp
```

Para reemplazarla, conserva los mismos nombres de archivo o actualiza `profileImage` y `profileImageWebp` en `src/lib/site-config.ts`. Mantén un `alt` descriptivo y evita usar la imagen como fondo para no perder semántica.

## GitHub Pages y dominio

El sitio final se publicará en:

```txt
https://luvjulixn.com
```

Para dominio personalizado, el build debe usar:

```bash
VITE_BASE_PATH=/
```

El workflow `.github/workflows/deploy.yml` usa `/` como base por defecto. La variable de repositorio `VITE_BASE_PATH` permite sobrescribir ese valor si se necesita una publicación temporal.

Para publicar temporalmente en GitHub Pages sin dominio personalizado:

```bash
VITE_BASE_PATH=/luvjulixn/
```

La configuración del dominio debe completarse en GitHub:

1. Ir a `Settings > Pages`.
2. Seleccionar despliegue mediante GitHub Actions.
3. Configurar `luvjulixn.com` como custom domain.
4. Verificar DNS del dominio.
5. Mantener `VITE_BASE_PATH=/` para producción.

El archivo `public/CNAME` incluye `luvjulixn.com`, pero la configuración desde GitHub Settings sigue siendo necesaria.

## SEO estático

El sitio mantiene en `index.html`:

- `html lang="es"`
- título y descripción oficiales;
- canonical `https://luvjulixn.com/`;
- Open Graph y Twitter card;
- imagen OG temporal `https://luvjulixn.com/og-image.svg`;
- JSON-LD `Person` con redes reales;
- `robots.txt`;
- `sitemap.xml`.

Por usar Hash Router en GitHub Pages, los crawlers sociales normalmente leen los metadatos estáticos de `index.html`. Los títulos y descripciones cambian en el navegador al navegar por rutas, pero las previews sociales específicas por proyecto tienen esta limitación en un sitio estático con rutas hash.

La imagen OG temporal debe reemplazarse posteriormente por:

```txt
public/og-image.png
```

Dimensiones recomendadas: `1200x630`.

## Tipografía

La identidad define Satoshi para títulos e Inter para textos. No se incluye Satoshi porque requiere licencia.

Temporalmente se usa:

- Inter para texto.
- Space Grotesk como fallback de títulos.

Cuando exista licencia de Satoshi, agrega los archivos de fuente y actualiza `--font-display` en `src/styles.css`.

## Pendientes

- Reemplazar `public/og-image.svg` por `public/og-image.png`.
- Configurar DNS y custom domain en GitHub Pages.
- Reemplazar o ampliar galería real de proyectos cuando existan imágenes confirmadas.

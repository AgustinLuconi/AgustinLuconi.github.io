# agustinluconi.github.io

Mi portfolio: quién soy, mis proyectos, el stack que uso y cómo contactarme.

**Sitio:** https://agustinluconi.github.io

Está en español y en inglés, y tiene algunos detalles de "terminal": una consola interactiva en el inicio (probá `help`) y una paleta de comandos con `Ctrl+K` / `⌘K` o `/`.

## Stack

- React 19 + Vite
- Tailwind CSS 4
- pnpm como gestor de paquetes
- GitHub Pages para publicar, con GitHub Actions

## Cómo levantarlo

Necesitás Node 22 y pnpm (con `corepack enable` alcanza).

```bash
pnpm install
pnpm dev       # http://localhost:5173
pnpm build     # genera dist/
pnpm preview   # sirve el build para probarlo
```

## Estructura

```
src/
  data.js            todo el contenido: proyectos, stack, línea de tiempo y textos
  App.jsx            rutas (#/about, #/work, #/project/<id>...) y título de cada página
  context.jsx        idioma y ruteo
  pages/             Inicio, Sobre mí, Proyectos, Stack, Contacto y la página de cada proyecto
  components/        barra de navegación, pie, consola, paleta de comandos y piezas comunes
public/
  shots/             capturas de los proyectos (WebP)
  CV_Agustin_Luconi.pdf
  og-image.png       imagen que se ve al compartir el link
design/              exportación original del diseño (no se publica)
```

## Agregar un proyecto

1. Subí las capturas a `public/shots/` en WebP (1440×900 para escritorio, 480 de ancho para celular).
2. Agregá el proyecto al final de `PROJECTS` en `src/data.js`, copiando la forma de uno existente.
   - `repo` y `demo` son opcionales. Si el código es privado, usá `privateNote`.
   - `status` puede ser `shipped`, `completed` o `in_development`.
3. Sumalo a la línea de tiempo (`TIMELINE`) si corresponde.

El contador de proyectos del inicio se calcula solo.

## Publicación

Cada push a `main` corre el workflow `.github/workflows/deploy.yml`, que compila con pnpm y publica `dist/` en GitHub Pages.

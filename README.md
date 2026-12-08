# Portafolio — José Luis Farías

Sitio personal estático construido con **Astro**, **Tailwind CSS** y **React** (islas + Framer Motion). Reemplaza el WordPress en `https://softcompany.online/portafoliojf/`.

Basado en la plantilla MIT de [Rishikesh S](https://github.com/rkeshs/my-portfolio).

## Requisitos

- Node.js 22.12 o superior
- npm

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:4321/portafoliojf/`.

## Comandos

| Comando           | Descripción                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Servidor de desarrollo               |
| `npm run build`   | Genera el sitio estático en `dist/`  |
| `npm run preview` | Previsualiza el build de producción  |
| `npm run check`   | Diagnósticos de Astro                |

## Editar el contenido

Todo el texto editable vive en un solo archivo:

[`src/data/portfolio.ts`](src/data/portfolio.ts)

Ahí puedes cambiar nombre, hero, sobre mí, experiencia, proyectos, educación, contacto y enlaces.

### Imágenes de proyectos

1. Coloca archivos en `public/projects/` (por ejemplo `educacion-futura.jpg`).
2. En `portfolio.ts`, añade el nombre del archivo en el campo `image` del proyecto:

```ts
{
  id: "educacion-futura",
  // ...
  image: "educacion-futura.jpg",
}
```

Si un proyecto no tiene imagen, se muestra un placeholder con ícono e inicial.

### Curriculum (PDF)

Ruta esperada:

`public/cv/CV_Jose_Luis_Farias.pdf`

El botón «Descargar CV» ya apunta a esa ruta (con el `base` `/portafoliojf`).

En el repo hay un **stub PDF mínimo** (~45 bytes) para que el build y el enlace no fallen. **Sustitúyelo por tu CV real** con el mismo nombre de archivo antes de publicar.

## Generar el sitio

```bash
npm run build
```

La salida queda en `dist/`. La configuración usa:

- `site: 'https://softcompany.online'`
- `base: '/portafoliojf'`
- `output: 'static'`

Todas las rutas públicas deben resolverse bajo `/portafoliojf/`.

## Despliegue en el VPS

**No ejecutes el despliegue desde este repositorio sin respaldar antes el WordPress actual.**

### Pasos previos (una sola vez)

1. Respalda el WordPress actual en `public_html/portafoliojf/` (archivos + base de datos si aplica).
2. Vacía la carpeta de destino (o muévela a un directorio de respaldo).
3. Asegura permisos/propietario adecuados del sitio web (usuario del panel o `nobody`/`apache` según tu AlmaLinux/CyberPanel).

### Opción A (recomendada): build local + rsync

1. Edita las variables al inicio de [`deploy.sh`](deploy.sh) (`SSH_USER`, `SSH_HOST`, `SSH_PORT`, `REMOTE_DIR`).
2. En tu máquina:

```bash
npm run build
./deploy.sh
```

El script sube solo el contenido de `dist/` a `public_html/portafoliojf/` por SSH (puerto configurable). **No incluye credenciales**: usa tu clave SSH o el agente.

### Opción B: build en el VPS

1. Clona el repo **fuera** de `public_html` (por ejemplo `/home/usuario/apps/portafolio`).
2. Instala Node.js 22+ en AlmaLinux.
3. Ejecuta `npm install && npm run build`.
4. Copia `dist/` a `public_html/portafoliojf/`:

```bash
rsync -a --delete dist/ /ruta/a/public_html/portafoliojf/
```

### Actualizaciones posteriores

1. Edita `src/data/portfolio.ts` (o el código).
2. `git push` a este repositorio.
3. Vuelve a generar y redesplegar (opción A o B).

## SEO y accesibilidad

- Título, descripción, Open Graph y favicon «JF»
- `sitemap-index.xml` y `robots.txt`
- Tema claro/oscuro con preferencia del sistema y persistencia
- Contraste AA, navegación por teclado, `prefers-reduced-motion`

## Licencia

MIT. Incluye aviso de copyright de José Luis Farías y de Rishikesh S por la plantilla de origen.

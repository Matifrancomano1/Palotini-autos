# Palotini Autos · sitio web (Next.js)

## Para arrancar
```bash
npm install
npm run dev
```
Abrí http://localhost:3000

## Dónde se cambia cada cosa
| Qué | Archivo |
|---|---|
| **Autos (stock)**: agregar, sacar, editar | `data/autos.json` |
| Fotos de los autos | `public/img/` |
| WhatsApp, teléfono, locales, dominio | `lib/autos.ts` |
| Textos de la home (hero, pasos, financiación) | `app/page.tsx` |
| Ficha de cada auto (galería, specs) | `components/FichaAuto.tsx` |
| Formulario de consulta | `components/ConsultaForm.tsx` |
| Estilos (colores, tipografía) | `app/globals.css` |
| Título, descripción para Google | `app/layout.tsx` |

## Cómo agregar un auto
1. Copiá un bloque `{ ... }` de `data/autos.json` y cambiá los datos.
2. `slug` tiene que ser único y sin espacios (ej.: `toyota-hilux-2024`). Es la URL: `/autos/toyota-hilux-2024`.
3. Poné las fotos en `public/img/` y referencialas en `fotos` como `img/nombre.webp`.
   - `card`: foto de la tarjeta (recomendado ~720px de ancho).
   - `thumbs` (opcional): tira con todas las miniaturas una al lado de la otra. Si no la tenés, borrá `thumbs` y la ficha usa las fotos directamente.
4. `precio`: `null` muestra "Precio a consultar"; si ponés `"USD 25.000"` se muestra ese texto.
5. Para sacar un auto vendido, borrá su bloque.

## Publicar en Vercel
1. Subí la carpeta a un repo de GitHub.
2. En vercel.com → *Add New Project* → elegí el repo → *Deploy* (no hay que configurar nada).
3. En *Settings → Domains* agregá `palotiniautos.com.ar` y seguí las instrucciones del DNS.

Cada vez que hagas `git push` (por ejemplo, después de editar `autos.json`), Vercel publica solo.

## URLs útiles
- `/#ford-ranger-raptor-2025` → abre la ficha en el modal de la home
- `/autos/ford-ranger-raptor-2025` → página propia del auto (para compartir y Google)
- `/?auto=ford-ranger-raptor-2025#consulta` → formulario con ese auto ya elegido

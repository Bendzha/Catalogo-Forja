# Catálogo ARIAS Supply & Logistics

Catálogo de ropa de trabajo con cotizador por talla. El visitante elige las prendas, indica cuántas
necesita de cada talla y envía la cotización por WhatsApp o correo. No hay pagos ni base de datos:
todo funciona en el navegador.

Hecho con React, TypeScript, Vite y Tailwind CSS.

## Usarlo en tu computador

```bash
npm install
npm run dev
```

Otros comandos: `npm run build` genera la versión para publicar en `dist/`, `npm run preview` la
muestra y `npm run lint` revisa el código.

## Dónde se cambia cada cosa

| Qué | Dónde |
| --- | --- |
| Nombre, teléfono, horario, WhatsApp y correo | `src/config.ts` |
| Colores y tipografía | bloque `@theme` de `src/index.css` |
| Productos, precios y tallas | `src/data/productos.ts` |
| Textos y prendas de la portada | `src/pages/Home.tsx` |
| Título y descripción para Google y redes | `index.html` |
| Logo, ícono e imagen para compartir | `public/images/logo-casco.png`, `public/favicon.png`, `public/og.jpg` |

El WhatsApp y el correo también se pueden definir en un archivo `.env`, sin tocar el código:

```
VITE_WHATSAPP_NUMERO=56912345678
VITE_CONTACTO_EMAIL=ventas@ejemplo.cl
```

## Agregar la foto de un producto

1. Guarda la imagen en `public/productos/`, idealmente en WebP y con fondo transparente o blanco.
2. En `src/data/productos.ts`, cambia `imagen: null` por `imagen: "/productos/archivo.webp"`.

Mientras `imagen` sea `null`, el producto aparece al final del catálogo con el aviso "Foto pendiente".

## Precios

Cada talla tiene `precio2026` y `precio2027`. El sitio usa el que corresponde al año en curso
(ver `precioVigente` en `src/utils/catalogo.ts`).

## Publicar

`vercel.json` (Vercel) y `public/_redirects` (Netlify y Cloudflare Pages) ya hacen que los enlaces
directos, como `/producto/prod-024`, funcionen al recargar. Al tener dominio, escribe la dirección
completa de `og.jpg` en `index.html` para que se vea la imagen al compartir el enlace.

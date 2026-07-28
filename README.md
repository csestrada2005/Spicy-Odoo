# Spicy

Tienda web (storefront) para la marca **Spicy**, construida como una aplicación
React con renderizado en servidor (SSR) sobre TanStack Start y Nitro.

> [!IMPORTANT]
> **La capa de datos (catálogo y carrito) es trabajo pendiente para el nuevo
> responsable.** En su versión original, el catálogo y el carrito se alimentaban
> de la **Shopify Storefront API**; esa fue la plataforma **anterior**. El
> proyecto se entrega para migrar a **Odoo**, por lo que la integración con
> Shopify **ya no aplica** y debe reemplazarse por el backend elegido (Odoo vía
> API, u otro). Consulta [Migración de la capa de datos](#migración-de-la-capa-de-datos).

## Stack

| Área              | Tecnología                                              |
| ----------------- | ------------------------------------------------------- |
| Framework / SSR   | [TanStack Start](https://tanstack.com/start) + [Nitro](https://nitro.build/) |
| UI                | [React 19](https://react.dev/)                          |
| Router            | [TanStack Router](https://tanstack.com/router)          |
| Data fetching     | [TanStack Query](https://tanstack.com/query)            |
| Estado (carrito)  | [Zustand](https://zustand-demo.pmnd.rs/)                |
| Estilos           | [Tailwind CSS v4](https://tailwindcss.com/)             |
| Bundler           | [Vite 8](https://vite.dev/)                              |
| Comercio          | _(anterior)_ [Shopify Storefront API](https://shopify.dev/docs/api/storefront) — **a reemplazar**, ver [Migración](#migración-de-la-capa-de-datos) |
| Lenguaje          | TypeScript                                              |
| Gestor de paquetes| [Bun](https://bun.sh/)                                  |

## Requisitos previos

- [Bun](https://bun.sh/) (este proyecto usa `bun.lock` como único lockfile).
- _(Solo mientras siga en pie la capa Shopify anterior)_ una tienda de Shopify
  con la **Storefront API** habilitada y un token de acceso público de
  Storefront. Tras migrar a Odoo (u otro backend) este requisito desaparece —
  ver [Migración de la capa de datos](#migración-de-la-capa-de-datos).

## Instalación

```bash
bun install
```

## Variables de entorno

> Estas variables corresponden a la capa Shopify **anterior** y solo aplican
> mientras esa integración siga en el código. Al migrar a Odoo (u otro backend)
> serán sustituidas por las credenciales de la nueva plataforma — ver
> [Migración de la capa de datos](#migración-de-la-capa-de-datos).

Copia el archivo de ejemplo y rellena los valores:

```bash
cp .env.example .env
```

| Variable                        | Descripción                                                                                     |
| ------------------------------- | ----------------------------------------------------------------------------------------------- |
| `VITE_SHOPIFY_STORE_DOMAIN`     | Dominio permanente de la tienda, p. ej. `tu-tienda.myshopify.com` (sin `https://` ni barra final). |
| `VITE_SHOPIFY_STOREFRONT_TOKEN` | Token público de acceso de la Storefront API.                                                   |

> Las variables con prefijo `VITE_` se incrustan en el bundle del cliente en
> tiempo de build. El token de Storefront es un token público de solo lectura
> pensado para el navegador, pero aun así **nunca debe commitearse**: `.env`
> está en `.gitignore` y solo se versiona `.env.example`.

## Scripts

| Comando            | Descripción                                        |
| ------------------ | -------------------------------------------------- |
| `bun run dev`      | Arranca el servidor de desarrollo (Vite).          |
| `bun run build`    | Genera el build de producción.                     |
| `bun run preview`  | Sirve localmente el build de producción.           |
| `bun run lint`     | Ejecuta ESLint sobre el proyecto.                  |
| `bun run format`   | Formatea el código con Prettier.                   |

### Desarrollo

```bash
bun run dev
```

### Build de producción

```bash
bun run build
```

## Migración de la capa de datos

Este frontend fue construido contra la **Shopify Storefront API**, que es la
plataforma de comercio **anterior**. La entrega contempla migrar a **Odoo**, por
lo que **reemplazar la capa de datos es trabajo pendiente del nuevo responsable**.
Este README no describe la integración con Odoo; solo señala qué hay que sustituir.

Los puntos donde vive hoy la lógica de Shopify y que deben reemplazarse por el
backend elegido (Odoo por API, u otro) son:

| Archivo                       | Responsabilidad actual (Shopify)                                  |
| ----------------------------- | ----------------------------------------------------------------- |
| `src/lib/shopify.ts`          | Cliente HTTP y credenciales de la Storefront API.                 |
| `src/lib/shopify-catalog.ts`  | Consultas de catálogo/producto y los hooks que los exponen a la UI.|
| `src/stores/cartStore.ts`     | Estado del carrito (`cartStore`) y su sincronización de checkout.  |

> [!NOTE]
> Las **dos opciones de migración** —(1) reconstruir el sitio dentro de Odoo, o
> (2) conservar este frontend y conectarlo a Odoo por API— están descritas en el
> documento **DOCUMENTO_ENTREGA_SPICY**. Consúltalo antes de decidir el camino;
> los pasos concretos de integración con Odoo quedan a cargo del nuevo responsable.

## Despliegue

El proyecto usa Nitro **sin preset**, por lo que es agnóstico del host: Nitro
autodetecta el destino, o puedes fijarlo con la variable `NITRO_PRESET` en el
momento del deploy (por ejemplo `node-server`, `cloudflare-pages`, etc.).
Consulta la [documentación de presets de Nitro](https://nitro.build/deploy)
para el proveedor que corresponda.

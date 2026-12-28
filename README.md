# Nanai · Terapia Manual

Sitio web oficial de **Nanai · Terapia Manual**, construido con **Astro**, **React 19**, **Tailwind CSS v4**, **Contentful CMS** (SSR) y listo para desplegar en **Netlify**.

## Requisitos

- Node.js `>= 22.0.0`
- `pnpm`

## Variables de entorno

Copiá `.env.example` a `.env` y completá tus credenciales de Contentful:

```env
SITE_URL=https://tu-dominio.netlify.app
CONTENTFUL_SPACE_ID=
CONTENTFUL_DELIVERY_TOKEN=
CONTENTFUL_ENVIRONMENT=master
```

> Si `CONTENTFUL_SPACE_ID` y `CONTENTFUL_DELIVERY_TOKEN` están vacíos, el sitio renderiza automáticamente con los datos de respaldo en `src/data/fallback.ts`.

Consultá [CONTENTFUL_MODEL.md](./CONTENTFUL_MODEL.md) para ver los Content Types y cómo adaptar `src/lib/contentful/schema.ts` si el backend modifica nombres de campos.

## Comandos

| Comando | Descripción |
| :--- | :--- |
| `pnpm install` | Instala dependencias |
| `pnpm dev` | Servidor de desarrollo (`localhost:4321`) |
| `pnpm check` | Verifica tipos de Astro y TypeScript |
| `pnpm test` | Ejecuta los tests unitarios con Vitest |
| `pnpm build` | Compila la app SSR para Netlify en `./dist/` |

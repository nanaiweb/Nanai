# Modelo de Datos en Contentful — Nanai · Terapia Manual

Este documento define el contrato entre **Contentful CMS** y el frontend de **Nanai**.

## Arquitectura Desacoplada para el Backend Dev

La integración con Contentful está aislada en `src/lib/contentful/` siguiendo un patrón Adaptador:

- **`src/lib/contentful/schema.ts`**: centraliza todos los IDs de `content_type` y los nombres/alias de cada campo. **Si el backend renombra un Content Type o un campo, solo se actualiza este archivo.**
- **`src/lib/contentful/mappers.ts`**: transforma las respuestas de Contentful al contrato interno `SiteData` (`src/data/types.ts`). **Si cambia la estructura del modelo** (por ejemplo, unir colecciones o agregar referencias), solo se ajusta el mapper correspondiente.
- **`src/lib/contentful/client.ts`**: `extractText()` soporta automáticamente tanto **Short/Long Text** como **Rich Text**, por lo que cambiar el tipo de campo de texto en Contentful no rompe el frontend.
- **Carga independiente (`Promise.allSettled` / `safeGetEntries`)**: cada sección se consulta de forma aislada. Lo que aún no esté creado o publicado en Contentful usa automáticamente el respaldo local (`src/data/fallback.ts`).

---

## Content Types Sugeridos

### 1. `configuracionSitio` *(Singleton — 1 entrada)*
| Campo ID | Tipo sugerido | Descripción |
| :--- | :--- | :--- |
| `heroDescripcion` | Long Text / Rich Text | Texto debajo del logo en el Hero. |
| `sobreMiTitulo` | Short Text | Título de sección (ej. `"Sobre mí"`). |
| `sobreMiBiografia` | Long Text / Rich Text | Biografía de Valentina. |
| `sobreMiFoto` | Media (Image) | Foto de perfil profesional. |
| `serviciosTitulo` | Short Text | Título de tipos de masajes. |
| `serviciosSubtitulo` | Long Text | Subtítulo de tipos de masajes. |
| `packsTitulo` | Short Text | Título de packs. |
| `packsSubtitulo` | Long Text | Subtítulo de packs. |
| `productosTitulo` | Short Text | Título de productos. |
| `productosSubtitulo` | Long Text | Subtítulo de productos. |
| `turnosTitulo` | Short Text | Título de banner de turnos. |
| `turnosDescripcion` | Long Text | Texto descriptivo de turnos (desktop). |
| `turnosBeneficios` | Short Text (List) o Long Text | Lista de beneficios (uno por línea). |
| `turnosImagen` | Media (Image) | Imagen de la sección turnos (desktop). |
| `urlReservaTurnos` | Short Text (URL) | **Link externo de agenda** para los botones "Reservá tu turno". |
| `resenasTitulo` | Short Text | Título de reseñas. |

### 2. `servicioMasaje` *(Colección — Tipos de masajes)*
| Campo ID | Tipo | Descripción |
| :--- | :--- | :--- |
| `nombre` | Short Text | Nombre del masaje. |
| `descripcion` | Long Text | Descripción breve. |
| `precio` | Integer / Number | Precio en ARS (ej. `40000`). |
| `duracion` | Short Text | Ej. `"2 horas"`, `"1 hora"`. |
| `icono` | Short Text | `"relajante"`, `"descontracturante"` o `"cuerpoCompleto"`. |
| `iconoCustom` | Media (opcional) | SVG/imagen personalizada si se desea reemplazar el ícono base. |
| `variante` | Short Text (opcional) | `"light"`, `"violet"` o `"transparent"`. |
| `orden` | Integer | Orden de aparición. |

### 3. `packMasaje` *(Colección — Packs y precios)*
| Campo ID | Tipo | Descripción |
| :--- | :--- | :--- |
| `nombre` | Short Text | Título del pack (ej. `"Masajes 2x1"`). |
| `descripcion` | Long Text | Descripción breve. |
| `precio` | Integer / Number | Precio en ARS. |
| `duracion` | Short Text | Ej. `"2 horas"`. |
| `imagen` | Media (Image) | Imagen de fondo y vista completa (Lightbox). |
| `orden` | Integer | Orden de aparición. |

### 4. `producto` *(Colección — Productos a la venta)*
| Campo ID | Tipo | Descripción |
| :--- | :--- | :--- |
| `nombre` | Short Text | Nombre del producto. |
| `descripcion` | Long Text | Descripción breve. |
| `precio` | Integer / Number | Precio en ARS. |
| `imagen` | Media (Image) | Foto del producto y vista completa (Lightbox). |
| `orden` | Integer | Orden en el carrusel. |

### 5. `resena` *(Colección — Comentarios de clientes)*
| Campo ID | Tipo | Descripción |
| :--- | :--- | :--- |
| `nombre` | Short Text | Nombre del cliente. |
| `origen` | Short Text | Ej. `"Google"`, `"Instagram"`. |
| `estrellas` | Decimal / Number | De `1` a `5` (admite `.5` para medias estrellas). |
| `comentario` | Long Text | Texto de la reseña. |
| `avatarTipo` | Short Text | `"flordeLoto"`, `"planta"`, `"estrella"` o `"perfil"`. |
| `avatarFoto` | Media (opcional) | Foto de perfil opcional. |
| `orden` | Integer | Orden de aparición. |

### 6. `contacto` *(Singleton — 1 entrada)*
| Campo ID | Tipo | Descripción |
| :--- | :--- | :--- |
| `whatsapp` | Short Text | Número visible (ej. `"11 6445-3643"`). |
| `mensajeWhatsapp` | Short Text (opcional) | Mensaje prellenado al abrir WhatsApp. |
| `direccion` | Short Text | Ej. `"Pedro Martinez 39 - Villa Tesei"`. |
| `direccionUrlMapa` | Short Text (opcional) | Link a Google Maps. |
| `instagram` | Short Text | `@usuario` o URL completa. |
| `tiktok` | Short Text | `@usuario` o URL completa. |

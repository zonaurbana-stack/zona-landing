# Contrato de Backend Definitivo — Catálogo Comercial y Leads (Zona Pro)

Este documento define el contrato entre **`zona-landing`** (Next.js) y **`zona-pros`** (FastAPI) para:

1. El **catálogo comercial público** (`/estructuras` y `/estructuras/[slug]`), administrado desde **Zona Pro** de forma independiente al inventario operativo del ERP (**Sistema Zona**).
2. El **formulario de consultas comerciales**, conectado al endpoint existente `POST /api/v1/inbound/landing` de **Zona Pro** (cartera de **Matías Vagli**).

> **Principio de seguridad y enfoque comercial:**
> - El catálogo público **nunca** expone estados de disponibilidad (`libre`, `ocupado`, `reservado`), precios, tarifas internas, comisiones, clientes actuales ni datos contractuales del ERP.
> - Todas las fichas publicadas invitan a consultar mediante el CTA **"Consultar por esta ubicación"**.
> - Las fotografías son curadas y administradas desde **Zona Pro** (pueden ser fotografías profesionales o recreaciones publicitarias generadas con IA, marcadas con `is_illustrative: true`). Nunca se consumen fotos automáticamente del ERP.
> - La integración institucional de la portada (**«Ofrecé tu espacio»** con Sistema Zona y el contacto de la portada) permanece sin cambios.

---

## Variables de entorno privadas (server-only)

Nunca exponer estas variables al navegador (`NEXT_PUBLIC_`):

- `ZONA_PROS_API_URL`: URL base de Zona Pro (ej. `https://zona-pros-production.up.railway.app`). Usada tanto para leer el catálogo comercial como para enviar consultas comerciales.
- `ZONA_LANDING_KEY`: clave privada compartida con Zona Pro para el header `X-Zona-Landing-Key` en `POST /api/v1/inbound/landing`.

---

## 1. Catálogo Comercial Público en Zona Pro

### 1.1 Listado paginado de estructuras

`GET /api/v1/public/structures/`

Endpoint público de solo lectura (sin autenticación de usuario). Debe aplicar **paginación y filtros del lado del servidor** y devolver facetas globales del catálogo publicado (o acordes al universo filtrable), nunca calculadas solo sobre una página.

#### Query params soportados

| Parámetro | Tipo | Default | Reglas |
| --- | --- | --- | --- |
| `page` | `int` | `1` | Entero positivo (`>= 1`). |
| `page_size` | `int` | `12` | Entero entre `1` y `48`. La vista de mapa y el sitemap consultan con `page_size=48`. |
| `q` | `string` | `""` | Búsqueda case-insensitive (idealmente sin acentos) por nombre comercial, descripción, localidad, dirección o características. |
| `locality` | `string` | `""` | Filtro por localidad exacta (ej. `Dolores`). |
| `format` | `string` | `""` | Filtro por `format_type` (ej. `monoposte`, `pantalla_led`, `refugio`, `cartelera_simple`, `pantalla_trasnluminada`, `columna`, `terraza`, `medianera`). |

#### Orden sugerido

1. `is_featured DESC` (ubicaciones destacadas primero)
2. Orden editorial o `updated_at DESC, id DESC`.

#### Respuesta definitiva (`200 OK`)

```json
{
  "count": 24,
  "page": 1,
  "page_size": 12,
  "results": [
    {
      "id": 101,
      "erp_location_id": 42,
      "erp_structure_id": 104,
      "slug": "dolores-ruta-2-km-204",
      "name": "Autovía 2 Km 204 — Acceso Norte Dolores",
      "description": "Ubicación estratégica de gran porte sobre el corredor turístico hacia la Costa Atlántica, con visibilidad limpia a más de 300 metros.",
      "locality": "Dolores",
      "address": "Autovía 2 Km 204",
      "latitude": -36.266209,
      "longitude": -57.706403,
      "format_type": "monoposte",
      "format_label": "Monoposte",
      "dimensions": {
        "width_m": 12,
        "height_m": 4,
        "label": "12m x 4m"
      },
      "orientation": "Norte - Sur",
      "traffic_direction": "Sentido hacia Costa Atlántica",
      "is_featured": true,
      "features": [
        "Visibilidad de larga distancia sin obstrucciones",
        "Iluminación nocturna LED",
        "Corredor de alto tránsito turístico e interurbano"
      ],
      "cover_image": {
        "url": "https://cdn.zonaurbanapublicidad.com.ar/catalogo/dolores-ruta-2-km-204-cover.jpg",
        "alt": "Monoposte en Autovía 2 Km 204, acceso norte a Dolores",
        "caption": "Vista diurna sobre Autovía 2",
        "is_illustrative": false
      },
      "gallery": [
        {
          "url": "https://cdn.zonaurbanapublicidad.com.ar/catalogo/dolores-ruta-2-km-204-noche.jpg",
          "alt": "Vista nocturna iluminada del monoposte en Dolores",
          "caption": "Recreación publicitaria nocturna",
          "is_illustrative": true
        }
      ],
      "faces": [
        {
          "id": 301,
          "erp_face_id": 201,
          "label": "Cara A — Sentido Costa Atlántica",
          "orientation": "Norte",
          "traffic_direction": "Hacia Costa Atlántica",
          "dimensions": {
            "width_m": 12,
            "height_m": 4,
            "label": "12m x 4m"
          },
          "images": [
            {
              "url": "https://cdn.zonaurbanapublicidad.com.ar/catalogo/dolores-ruta-2-km-204-cara-a.jpg",
              "alt": "Cara A sentido sur",
              "caption": null,
              "is_illustrative": false
            }
          ]
        }
      ],
      "metrics": null,
      "simulations": [],
      "updated_at": "2026-12-16T18:00:00Z"
    }
  ],
  "facets": {
    "localities": ["Dolores", "Ezeiza", "Canning", "Adrogué"],
    "formats": [
      { "type": "monoposte", "label": "Monoposte", "count": 6 },
      { "type": "pantalla_led", "label": "Pantalla LED", "count": 4 },
      { "type": "refugio", "label": "Refugio", "count": 14 }
    ]
  }
}
```

---

### 1.2 Ficha comercial por slug

`GET /api/v1/public/structures/{slug}/`

- `200 OK`: devuelve el objeto completo de la estructura pública más `related_structures` (opcional, hasta 3 fichas relacionadas).
- `404 Not Found`: si el slug no existe o la ficha no está publicada. `zona-landing` responde con página `404` (`notFound()`).

#### Respuesta definitiva (`200 OK`)

```json
{
  "id": 101,
  "erp_location_id": 42,
  "erp_structure_id": 104,
  "slug": "dolores-ruta-2-km-204",
  "name": "Autovía 2 Km 204 — Acceso Norte Dolores",
  "description": "Ubicación estratégica de gran porte sobre el corredor turístico hacia la Costa Atlántica, con visibilidad limpia a más de 300 metros.",
  "locality": "Dolores",
  "address": "Autovía 2 Km 204",
  "latitude": -36.266209,
  "longitude": -57.706403,
  "format_type": "monoposte",
  "format_label": "Monoposte",
  "dimensions": {
    "width_m": 12,
    "height_m": 4,
    "label": "12m x 4m"
  },
  "orientation": "Norte - Sur",
  "traffic_direction": "Sentido hacia Costa Atlántica",
  "is_featured": true,
  "features": [
    "Visibilidad de larga distancia sin obstrucciones",
    "Iluminación nocturna LED",
    "Corredor de alto tránsito turístico e interurbano"
  ],
  "cover_image": {
    "url": "https://cdn.zonaurbanapublicidad.com.ar/catalogo/dolores-ruta-2-km-204-cover.jpg",
    "alt": "Monoposte en Autovía 2 Km 204, acceso norte a Dolores",
    "caption": "Vista diurna sobre Autovía 2",
    "is_illustrative": false
  },
  "gallery": [
    {
      "url": "https://cdn.zonaurbanapublicidad.com.ar/catalogo/dolores-ruta-2-km-204-noche.jpg",
      "alt": "Vista nocturna iluminada del monoposte en Dolores",
      "caption": "Recreación publicitaria nocturna",
      "is_illustrative": true
    }
  ],
  "faces": [
    {
      "id": 301,
      "erp_face_id": 201,
      "label": "Cara A — Sentido Costa Atlántica",
      "orientation": "Norte",
      "traffic_direction": "Hacia Costa Atlántica",
      "dimensions": {
        "width_m": 12,
        "height_m": 4,
        "label": "12m x 4m"
      },
      "images": [
        {
          "url": "https://cdn.zonaurbanapublicidad.com.ar/catalogo/dolores-ruta-2-km-204-cara-a.jpg",
          "alt": "Cara A sentido sur",
          "caption": null,
          "is_illustrative": false
        }
      ]
    },
    {
      "id": 302,
      "erp_face_id": 202,
      "label": "Cara B — Sentido Buenos Aires",
      "orientation": "Sur",
      "traffic_direction": "Hacia CABA",
      "dimensions": {
        "width_m": 12,
        "height_m": 4,
        "label": "12m x 4m"
      },
      "images": []
    }
  ],
  "metrics": {
    "potential_audience": 450000,
    "monthly_traffic": 310000,
    "audience_profile": "Tránsito interurbano, familias y viajeros de fin de semana hacia la Costa Atlántica.",
    "seasonality": [
      { "period": "Ene", "index": 100 },
      { "period": "Feb", "index": 92 },
      { "period": "Mar", "index": 74 }
    ]
  },
  "simulations": [
    {
      "url": "https://cdn.zonaurbanapublicidad.com.ar/catalogo/dolores-ruta-2-km-204-sim-1.jpg",
      "alt": "Recreación publicitaria en monoposte de Dolores",
      "caption": "Vista ilustrativa a 150 metros",
      "is_illustrative": true
    }
  ],
  "updated_at": "2026-12-16T18:00:00Z",
  "related_structures": []
}
```

### 1.3 Reglas clave de campos e identificadores

- **Separación de IDs (muy importante):**
  - `id` (en la estructura) y `faces[].id` son enteros positivos (`int32`, `> 0`) propios de la ficha comercial en Zona Pro.
  - `erp_location_id`, `erp_structure_id` y `faces[].erp_face_id` son enteros positivos **opcionales** (`int | null`) que referencian el inventario real de Sistema Zona solo cuando la ficha comercial está vinculada.
  - **Nunca** se confunde el `id` comercial con los IDs del ERP: el formulario solo envía `location_id`, `structure_id` y `face_id` a `/api/v1/inbound/landing` cuando `erp_*_id` existe.
  - No utilizar prefijos como `loc_`, `str_` o `face_`.
- **Campos opcionales:** `description`, `address`, `latitude`, `longitude`, `dimensions`, `orientation`, `traffic_direction`, `cover_image`, `gallery`, `faces`, `metrics`, `simulations`, `updated_at` pueden omitirse o ser `null`/`[]`. Cuando `metrics` es `null` y `simulations` está vacío, la sección de audiencia se oculta automáticamente en la ficha.
- **Imágenes ilustrativas:** cada imagen (`cover_image`, `gallery[]`, `faces[].images[]`, `simulations[]`) admite `is_illustrative: boolean` (default `false`). Cuando es `true`, la UI muestra automáticamente la etiqueta **"Imagen ilustrativa"** / **"Recreación ilustrativa"**.
- **Slug:** solo minúsculas, números y guiones (`^[a-z0-9]+(?:-[a-z0-9]+)*$`).
- **Sitemap:** `zona-landing` recorre `GET /api/v1/public/structures/?page=N&page_size=48` de forma controlada para indexar todas las fichas publicadas.

---

## 2. Recepción de Consultas Comerciales en Zona Pro

Se reutiliza el endpoint ya implementado en `zona-pros/zona_pros/api/inbound.py` y validado por `LandingContact` en `zona-pros/zona_pros/api/landing_contact.py`.

### Endpoint

`POST /api/v1/inbound/landing`

### Headers

- `Content-Type: application/json`
- `X-Zona-Landing-Key: <ZONA_LANDING_KEY>`

### Payload enviado por `zona-landing`

```json
{
  "name": "Cliente de prueba",
  "company": "Empresa de prueba",
  "email": "cliente@example.com",
  "phone": "+54 11 5555 0100",
  "message": "Ubicación consultada: Autovía 2 Km 204 — Acceso Norte Dolores (Monoposte)\n\nMe interesa recibir una propuesta comercial para campaña de verano.",
  "location_id": 42,
  "structure_id": 104,
  "face_id": 201,
  "origin_path": "/estructuras/dolores-ruta-2-km-204",
  "utm_source": "google",
  "utm_medium": "organic",
  "utm_campaign": "dolores_verano",
  "utm_term": "publicidad",
  "utm_content": "catalogo"
}
```

### Reglas estrictas de compatibilidad con `LandingContact` (`extra="forbid"`)

- Solo `name` (1..255) y `email` (EmailStr, máx. 255) son obligatorios en Zona Pro; el formulario de `/estructuras` solicita además `company`, `phone` y `message`.
- `phone`: máx. 32 caracteres, patrón `^\+?[0-9 ()-]+$`, entre 7 y 15 dígitos.
- `origin_path`: máx. 200 caracteres, patrón `^/estructuras(/[a-z0-9_-]+)?/?$` (sin dominio ni query string).
- `location_id`, `structure_id`, `face_id`: enteros positivos estrictos (`1..2147483647`), enviados **únicamente** si la ficha comercial tiene `erp_location_id`, `erp_structure_id` o `erp_face_id`.
- `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`: campos individuales planos (nunca objeto `utm` anidado), máx. 120 caracteres, patrón `^[\p{L}\p{N} ._+~-]+$`.
- El nombre comercial de la estructura/cara consultada se antepone al `message` respetando el límite máximo de 2000 caracteres; **no** se envía `structure_interest`.
- **No** se envían `source_page`, `submitted_at`, `owner`, `assignee_id` ni campos opcionales vacíos.
- Se eliminan caracteres de control (`[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]`) de `name`, `company` y `message`.
- **Respuesta exitosa esperada:** `HTTP 201 Created` con `{"id": <número>}`.

> **Nota de despliegue:** el modelo `LandingContact` ampliado está preparado localmente en `zona-pros` y debe desplegarse antes de habilitar consultas con contexto completo en producción. En caso de error de conexión o respuesta distinta de `201`, `zona-landing` nunca simula éxito y ofrece contacto directo con **Matías Vagli** (`vaglimatias@zonaurbanapublicidad.com.ar`).

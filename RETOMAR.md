# Dónde quedamos con el catálogo de Zona Urbana

- **Zona Landing.** El commit `c1bd5ef` está en `origin/main`. Incluye el listado `/estructuras`, las fichas `/estructuras/[slug]` y el formulario de consulta. Pasaron los 17 tests, el chequeo de tipos y el build. La prueba en navegador con un backend simulado confirmó el listado filtrado, el envío por cara con referencias del ERP y UTMs, y el HTTP 404 para fichas inexistentes. El lint global tiene tres errores previos en `BrandMarquee.tsx`.
- **Zona Pros.** Matías confirmó el despliegue en Railway del commit `ee1f8f5`. El listado público respondió HTTP 200 con 0 fichas publicadas. El OpenAPI de producción incluye el detalle por slug y el formulario ampliado. No se confirmó todavía el despliegue de la landing ni se envió una consulta a producción.

## Al retomar

1. Confirmar que la landing desplegada esté sirviendo `c1bd5ef` y tenga configuradas en el servidor `ZONA_PROS_API_URL` y `ZONA_LANDING_KEY`.
2. Cargar y publicar la primera ficha desde el administrador del catálogo de Zona Pros.
3. Abrir el listado y la ficha en la landing, enviar una consulta de prueba identificable y comprobar en Zona Pros que se registró con el origen, los UTMs y las referencias del ERP que correspondan.

El contrato de integración está en [docs/BACKEND_CONTRACT.md](docs/BACKEND_CONTRACT.md).

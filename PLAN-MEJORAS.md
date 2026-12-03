# Plan de mejoras del sitio RHS

Objetivo: renovar el sitio para su reemplazo público conservando las URLs existentes y la presencia orgánica de RHS.

## Reglas del proyecto

- No renombrar las páginas HTML ni cambiar los slugs actuales sin documentar y aprobar una redirección equivalente.
- Mantener el dominio canónico, las etiquetas de Search Console y las URLs listadas en el sitemap.
- Verificar cada cambio en Git antes de integrarlo y antes de publicar.
- No publicar la nueva versión hasta completar la revisión final y coordinar el cambio con el responsable del dominio.

## Etapas de trabajo

### 1. Línea base: rutas, SEO y contenido — En curso

- [x] Registrar cada URL pública actual y asociarla a su archivo HTML local.
- [ ] Comparar título, descripción, canonical, encabezado H1 y contenido principal de cada página.
- [ ] Revisar enlaces internos, anchors y sitemap; anotar cualquier ruta actual que no exista en la nueva versión.
- [ ] Confirmar qué afirmaciones, cifras, nombres de clientes y referencias técnicas se mantienen.

**Criterio de cierre:** inventario revisado con el compañero; no quedan rutas importantes sin destino ni cambios SEO sin explicar.

#### Inventario inicial de rutas

| URL pública actual en Search Console | Archivo local | Canonical local | Último rastreo reportado |
|---|---|---|---|
| `/` | `index.html` | `https://www.redcontraincendios.net` | 2026-11-22 |
| `/contacto` | `contacto.html` | `https://www.redcontraincendios.net/contacto` | 2026-10-25 |
| `/mantenimiento-red-contra-incendios` | `mantenimiento-red-contra-incendios.html` | `https://www.redcontraincendios.net/mantenimiento-red-contra-incendios` | 2026-10-10 |
| `/equipos-para-piscinas` | `equipos-para-piscinas.html` | `https://www.redcontraincendios.net/equipos-para-piscinas` | 2026-10-10 |
| `/equipos-de-bombeo` | `equipos-de-bombeo.html` | `https://www.redcontraincendios.net/equipos-de-bombeo` | 2026-10-10 |
| `/equipos-y-accesorios` | `equipos-y-accesorios.html` | `https://www.redcontraincendios.net/equipos-y-accesorios` | 2026-10-05 |
| `/motobombas-agua-potable` | `motobombas-agua-potable.html` | `https://www.redcontraincendios.net/motobombas-agua-potable` | URL compartida por el usuario; solicitud de indexación enviada, aún no indexada. |

Fuente: exportación de Search Console compartida por el usuario (`Tabla.csv`, columnas «URL» y «Último rastreo») más la URL de motobombas compartida por el usuario, pendiente de indexación. Para piscinas se conserva únicamente `/equipos-para-piscinas`, que ya está indexada. Se descarta `/equipos-de-piscinas` porque ofrece el mismo contenido y no es la URL preferida.

Se retiró la página obsoleta, sus enlaces, su sección de portada y su entrada del sitemap. La URL antigua no se conserva como contenido.

Los archivos de servicio conservan el mismo slug sin extensión para GitHub Pages. `404.html` es una página de error, no una URL de contenido que se deba incluir en el sitemap.

### 2. Marca y material visual

- [ ] Confirmar el logo oficial, variantes y uso en fondo claro/oscuro.
- [ ] Elegir fotografías reales por página y sección; retirar imágenes de relleno o repetidas.
- [ ] Definir recortes, proporciones, textos alternativos y tamaños optimizados.
- [ ] Preparar imágenes sociales de portada y revisar el favicon.

**Criterio de cierre:** identidad e imágenes aprobadas, cargan correctamente y representan los servicios reales.

### 3. Portada y navegación

- [ ] Priorizar en la portada la propuesta de valor, zona atendida y llamadas a cotizar/contactar.
- [ ] Mejorar jerarquía visual, espaciado, lectura y presentación de servicios, confianza y proyectos.
- [ ] Corregir el enlace «Proyectos» para que apunte a un `id` existente.
- [ ] Revisar menú y barra de contacto en móvil y escritorio.

**Criterio de cierre:** navegación clara; todos los CTA y anchors llevan al destino correcto en móvil y escritorio.

### 4. Páginas de servicios y contenido técnico

- [ ] Revisar mantenimiento, bombeo, piscinas, equipos/accesorios y las dos rutas adicionales.
- [ ] Recuperar información útil del sitio público que falte en la versión local.
- [ ] Mejorar títulos y subtítulos para que cada página describa claramente su servicio y ubicación.
- [ ] Validar cifras, afirmaciones sobre normas/certificaciones y datos de clientes con RHS.

**Criterio de cierre:** contenido vigente, coherente entre páginas y aprobado por el equipo.

### 5. Contacto y conversión

- [ ] Confirmar teléfono, WhatsApp, correo y área de atención.
- [ ] Probar el recorrido del formulario y decidir si se conserva WhatsApp o se conecta un servicio de recepción.
- [ ] Verificar mensajes de éxito/error, campos obligatorios y eventos de analítica.

**Criterio de cierre:** una solicitud de prueba llega al destino previsto y el usuario recibe confirmación clara.

### 6. Accesibilidad, rendimiento y detalles técnicos

- [ ] Revisar contraste, foco de teclado, textos alternativos, encabezados y movimiento reducido.
- [ ] Optimizar peso y carga de imágenes; revisar fuentes y scripts externos.
- [ ] Comprobar página 404, enlaces externos, HTTPS, datos estructurados y metadatos sociales.
- [ ] Revisar consola y errores de carga en las páginas principales.

**Criterio de cierre:** revisión manual completada en móvil y escritorio; sin errores visibles ni recursos rotos.

### 7. SEO y preparación del reemplazo

- [ ] Comparar todas las rutas públicas y locales, canonical, títulos, descripciones y sitemap.
- [ ] Confirmar que Search Console y analítica continúan correctamente configuradas.
- [ ] Revisar redirecciones necesarias para URLs antiguas adicionales, si el hosting las permite.
- [ ] Preparar una lista de verificación de publicación y reversión.

**Criterio de cierre:** aprobación del equipo para reemplazar el sitio; rutas y señales SEO críticas verificadas.

### 8. Publicación y seguimiento

- [ ] Integrar los cambios en la rama de publicación mediante el flujo Git acordado.
- [ ] Publicar en una ventana coordinada con el compañero.
- [ ] Verificar páginas, formulario, HTTPS, Search Console y analítica en el dominio real.
- [ ] Vigilar errores de rastreo, páginas no encontradas y contactos recibidos después del cambio.

**Criterio de cierre:** el sitio nuevo funciona en producción y las páginas principales responden bajo sus URLs esperadas.

## Hallazgos iniciales

- El proyecto local conserva las seis URLs reportadas por Search Console y suma dos páginas para las URLs adicionales que el usuario pidió indexar.
- La portada y la página de bombeo públicas conservan contenido y nombres de ruta que también están presentes en el proyecto local.
- El menú local enlaza «Proyectos» a `/#proyectos`; verificar que exista ese `id` en la portada.
- El formulario local abre WhatsApp mientras `formEndpoint` permanezca vacío.
- Las cifras de proyectos, constructores y premios requieren confirmación antes de republicarse.

## Acuerdos de Git

- Mantener cambios pequeños y revisables; usar una rama por etapa o conjunto coherente de cambios.
- Antes de integrar, revisar `git diff` y confirmar que no se alteraron slugs o canonicals accidentalmente.
- Registrar aquí decisiones pendientes que afecten contenido, marca, rutas o publicación.

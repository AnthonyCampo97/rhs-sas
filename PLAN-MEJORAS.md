# Plan de mejoras del sitio RHS

Objetivo: renovar el sitio para su reemplazo público conservando las URLs existentes y la presencia orgánica de RHS.

Fecha objetivo inicial: migrar el dominio a GitHub Pages el 19/12/2026.

Estado: el sitio ya está desplegado en `https://www.redcontraincendios.net` con HTTPS activo. La publicación técnica y la indexación de las siete páginas quedaron confirmadas en diciembre de 2026; continúa el seguimiento de medición y rastreo.

## Reglas del proyecto

- No renombrar las páginas HTML ni cambiar los slugs actuales sin documentar y aprobar una redirección equivalente.
- Mantener el dominio canónico, las etiquetas de Search Console y las URLs listadas en el sitemap.
- Verificar cada cambio en Git antes de integrarlo y antes de publicar.
- No publicar la nueva versión hasta completar la revisión final y coordinar el cambio con el responsable del dominio.

## Etapas de trabajo

### 1. Línea base: rutas, SEO y contenido — Completada

- [x] Registrar cada URL pública actual y asociarla a su archivo HTML local.
- [x] Conservar los slugs actuales y canonicals locales en el mismo dominio; las descripciones meta se podrán optimizar y no tienen que copiarse literalmente de Wix.
- [x] Terminar de cotejar títulos, H1 y contenido principal de todas las páginas con Wix; RHS confirma el cotejo.
- [x] Revisar enlaces internos, anchors y sitemap; anotar cualquier ruta actual que no exista en la nueva versión.
- [x] Confirmar cifras y referencias técnicas; mantener el bloque de clientes actualizado con los logos disponibles.

**Criterio de cierre:** rutas y canonicals locales preservan las URLs públicas que RHS decidió conservar; títulos y contenido revisados y hechos confirmados por RHS.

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

#### Comparación inicial de títulos, encabezados y contenido

| Página | Contraste con la web pública / Search Console | Estado |
|---|---|---|
| Inicio | El título y el H1 locales coinciden con los títulos visibles en el resultado público. La portada local conserva los mensajes principales; la sección explicativa retirada quedó solamente en la versión que se reemplazará. | Coincide en elementos principales; revisar el ancla de Proyectos en el punto 3. |
| Contacto | El título público/local es `CONTACTO | RHS SAS`; el H1 público es «CONTACTO» y el local «Contacto». El contenido y los datos de contacto corresponden. | Coincide; diferencia solo de mayúsculas. |
| Mantenimiento | URL confirmada en Search Console. El lector web no permitió contrastar la página pública en esta revisión. Título, H1, descripción y canonical locales apuntan al servicio y a la ruta prevista. | Falta cotejar contenido público y descripción. |
| Equipos de bombeo | El título y el H1 locales se actualizaron para reflejar la cobertura nacional, manteniendo el servicio y la ruta existentes. | Texto local actualizado; ruta indexada conservada. |
| Equipos para piscinas | Se actualizaron el título, la descripción y los metadatos para reflejar la cobertura nacional; el H1 y los temas principales se conservan. | Texto local actualizado; esta es la única URL local para piscinas. |
| Equipos y accesorios | URL confirmada en Search Console. El lector web no permitió contrastar el contenido público. El título, H1, descripción y canonical locales describen venta de equipos y accesorios con cobertura nacional. | Falta cotejar contenido público y descripción. |
| Motobombas de agua potable | URL añadida al proyecto por solicitud del usuario; todavía sin indexación confirmada. Título, H1, descripción y canonical son propios. Reescribí el cuerpo para enfocarlo en pozos, abastecimiento, instalación y mantenimiento de motobombas para agua potable. | Contenido diferenciado; pendiente validación factual de RHS y estado de indexación. |

Search Console confirma rastreo para seis URLs; la solicitud de `/motobombas-agua-potable` fue informada por el usuario. El lector web no expone las meta descripciones exactas y no pudo abrir todas las páginas, así que la comparación de esos datos queda pendiente de Search Console/Wix. Los titles y H1 sí se contrastaron en resultados públicos para portada, contacto, bombeo y piscinas.

#### Enlaces internos y sitemap

- Se revisaron los enlaces internos con fragmento (`#...`) en todas las páginas locales; los destinos y anchors existen, incluidos `#nosotros` y `#proyectos`.
- El sitemap contiene siete URLs: las seis reportadas por Search Console más `/motobombas-agua-potable`. No incluye la URL duplicada de piscinas ni rutas retiradas.
- El sitemap mantiene `lastmod` en `2026-11-22` para las páginas anteriores y no incluye `lastmod` para motobombas. Confirmar fechas reales antes de publicar; no se deben actualizar con fechas estimadas.
- No se detectaron URLs del inventario actual sin archivo local. La verificación final de rutas antiguas adicionales queda sujeta al historial completo de Search Console/Wix.

### 2. Marca y material visual

- [x] Confirmar y aplicar el logo oficial RHS en la cabecera sobre fondo oscuro.
- [x] Confirmar variantes del logo y su uso en fondos claros y oscuros; RHS aprueba su aplicación.
- [x] Integrar y acondicionar los siete logos de clientes disponibles en `image/clientes/`.
- [x] Elegir fotografías reales por página y sección; retirar imágenes que no correspondían al servicio o estaban repetidas.
- [x] Definir recortes, proporciones, textos alternativos y tamaños optimizados.
- [x] Preparar la imagen social Open Graph de portada y actualizar sus referencias.
- [x] Revisar e integrar un favicon SVG con las iniciales RHS.

**Criterio de cierre:** identidad e imágenes aprobadas, cargan correctamente y representan los servicios reales.

Nota de avance: se generó `image/og-rhs-colombia.jpg` en 1200×630 y se enlazó desde Open Graph, Twitter Cards y los datos estructurados. El favicon usa el monograma SVG RHS.

### 3. Portada y navegación

- [x] Priorizar en la portada la propuesta de valor, expansión de cobertura y llamadas a cotizar/contactar.
- [x] Mejorar la jerarquía de la portada y la lectura de los servicios, manteniendo visibles los elementos de confianza y proyectos.
- [x] Presentar los siete logos en una cinta horizontal continua, con control de pausa y alternativa estática para movimiento reducido.
- [x] Verificar que el enlace «Proyectos» apunte a un `id` existente (`#proyectos`).
- [x] Verificar los canales de contacto en web y móvil; RHS confirma que WhatsApp, llamada y correo funcionan correctamente.
- [x] Revisar visualmente el menú en móvil y escritorio; RHS confirma que ambas versiones están correctas.
- [x] Añadir ventana de bienvenida en la portada con opciones para cerrar, cotizar y ver servicios; aparece una vez por sesión.

**Criterio de cierre:** navegación clara; todos los CTA y anchors llevan al destino correcto en móvil y escritorio.

Nota de avance: RHS revisó la cabecera en Go Live y aprobó el logo y su contraste. Se unificaron los nombres de servicios en los menús. El código del menú móvil actualiza `aria-expanded` y permite cerrar con Escape; RHS confirmó que el menú se ve correctamente en móvil y escritorio.

### 4. Páginas de servicios y contenido técnico

- [x] Revisar la estructura, llamadas a cotizar y contenido local de las páginas de servicios.
- [x] Adoptar la versión 2 como fuente editorial; no depender de copiar textos de la versión anterior.
- [x] Unificar titles, H1 y títulos Open Graph/Twitter con estilo consistente y cobertura nacional.
- [x] Revisar y precisar el texto técnico general: frecuencias dependen del sistema y las piezas se describen según diseño, fabricante y aplicación.
- [ ] Confirmar con RHS la disponibilidad de productos y el alcance real de los servicios de mantenimiento y motobombas para agua potable.
- [x] Pulir titles, metadescripciones y textos Open Graph/Twitter de V2 para claridad, coherencia y conversión.
- [x] Ajustar títulos y H1 de piscinas y equipos/accesorios para indicar servicio y cobertura en Colombia.
- [x] RHS confirmó cifras y referencias técnicas; el bloque de clientes incluye los siete logos recibidos.
- [x] Ampliar las preguntas frecuentes con cobertura nacional, datos útiles para cotizar y mantenimiento de sistemas existentes; sincronizar el contenido visible con FAQ estructurado.

**Criterio de cierre:** contenido vigente, coherente entre páginas y aprobado por el equipo.

Nota de avance: V2 es la fuente editorial. Se ajustaron frecuencias de mantenimiento y descripciones de materiales y bombas para evitar generalizaciones; falta confirmar con RHS disponibilidad de productos y alcance operativo de los servicios.

### 5. Contacto y conversión

- [x] Priorizar teléfono, WhatsApp y correo; retirar el formulario por decisión de RHS.
- [x] RHS confirmó que los enlaces `wa.me`, `tel:` y `mailto:` funcionan en móvil y escritorio.
- [x] Emitir desde el sitio los eventos `click_whatsapp`, `click_telefono`, `click_email` y `click_cotizar` al `dataLayer`.
- [ ] Confirmar que Google Tag Manager tenga activadores/etiquetas para esos eventos y probarlos en modo de vista previa.

**Criterio de cierre:** los tres canales abren el destino previsto y sus eventos quedan medidos.

### 6. Accesibilidad, rendimiento y detalles técnicos

- [x] Revisar contraste, foco de teclado, textos alternativos, encabezados y movimiento reducido.
- [x] Optimizar nueve imágenes de mayor peso y corregir sus dimensiones declaradas; conservar los originales.
- [x] Revisar estrategia de carga: imágenes de contenido diferidas, fuentes con `display=swap`, GTM asíncrono y `main.js` con `defer`.
- [x] Confirmar HTTPS activo y enlace del crédito de Tech Master en HTTPS.
- [ ] Revisar la página 404, datos estructurados, metadatos sociales y errores de carga en las páginas principales.

**Criterio de cierre:** revisión manual completada en móvil y escritorio; sin errores visibles ni recursos rotos.

Nota de avance: la auditoría de contraste detectó texto blanco con contraste bajo en los botones verdes. Se oscureció el verde; también se confirmó un H1 por página, atributos alt en imágenes, foco visible y reglas para movimiento reducido.

### 7. SEO y preparación del reemplazo

- [x] Auditar las rutas principales de V2 en producción: se conservan slugs, canonicals, títulos y encabezados; las siete páginas responden en el dominio final.
- [x] Confirmar que el dominio y DNS quedaron correctamente configurados y que el sitio está desplegado en los motores de búsqueda (siete páginas indexadas en Search Console y resultados visibles en Google).
- [ ] Confirmar que analítica continúa correctamente configurada.
- [ ] Revisar redirecciones necesarias para URLs antiguas adicionales, si el hosting las permite.
- [x] Documentar la lista final de publicación y reversión del DNS para futuras actualizaciones.

Nota posterior al despliegue: las capturas de Search Console y Google compartidas por RHS confirman siete páginas indexadas (incluida `/motobombas-agua-potable`) y resultados visibles para el dominio. Queda cerrada la revisión de DNS y despliegue en buscadores. El flujo GA4 `G-41DLRYLLFE` aparece en GTM, pero RHS no encuentra la propiedad en su selector; confirmar titularidad/acceso con el analista antes de crear otro flujo. Tag Assistant mostró “No conectado”; “TechSol - Vista de página 61038” disparó en portada, mientras las etiquetas de llamada y WhatsApp no dispararon en el resumen. El analista debe confirmar si el disparo de conversión por vista de página es intencional y probar los eventos de clic.

**Criterio de cierre:** aprobación del equipo para reemplazar el sitio; rutas y señales SEO críticas verificadas.

### 8. Publicación y seguimiento — Desplegada; seguimiento abierto

- [x] Integrar los cambios en la rama de publicación mediante el flujo Git acordado; RHS confirmó el push.
- [x] Publicar el dominio en GitHub Pages y activar HTTPS.
- [x] Verificar en producción las siete rutas principales, sus canonicals y la redirección del dominio raíz a `www`.
- [x] RHS confirmó que WhatsApp, llamada y correo funcionan en web y móvil.
- [x] Confirmar la lectura e indexación de las siete páginas en Search Console y su aparición en resultados de Google.
- [ ] Cerrar la validación de GA4/Google Ads con el administrador del contenedor.
- [ ] Vigilar errores de rastreo, páginas no encontradas y contactos recibidos después del cambio.

**Criterio de cierre:** el sitio nuevo funciona en producción y las páginas principales responden bajo sus URLs esperadas.

## Hallazgos iniciales

- El proyecto local conserva las URLs principales y Search Console confirma siete páginas indexadas, incluida la ruta de motobombas de agua potable.
- «Motobombas de agua potable» ya aparece en el submenú Servicios y en los enlaces de pie de todas las páginas locales.
- La portada y la página de bombeo públicas conservan contenido y nombres de ruta que también están presentes en el proyecto local.
- El menú local enlaza «Proyectos» a `/#proyectos`; verificar que exista ese `id` en la portada.
- RHS decidió quitar el formulario y destacar WhatsApp, llamada telefónica y correo en la página de contacto.
- Las cifras de proyectos, constructores y premios requieren confirmación antes de republicarse.

## Acuerdos de Git

- Mantener cambios pequeños y revisables; usar una rama por etapa o conjunto coherente de cambios.
- Antes de integrar, revisar `git diff` y confirmar que no se alteraron slugs o canonicals accidentalmente.
- Registrar aquí decisiones pendientes que afecten contenido, marca, rutas o publicación.

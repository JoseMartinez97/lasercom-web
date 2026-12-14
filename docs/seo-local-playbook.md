# Plan de SEO local, reseñas, enlaces y Cloudflare para Lasercom

Guía práctica para Vicente y José María. Recoge las cuatro palancas con más impacto tras la auditoría de diciembre de 2026:

- **Reseñas en Google:** Lasercom tiene 6 reseñas (4,5★), el principal freno para salir primero en el mapa de Google (Local Pack) en Valencia.
- **Google Business Profile (GBP):** completar los 13 servicios reales con enlaces etiquetados y subir fotos del taller cada semana.
- **Directorios y enlaces locales:** dar de alta el negocio con datos idénticos en directorios de Valencia e industria.
- **Cloudflare (`lasercom.es`):** sustituir los saltos intermedios de `http://www.lasercom.es/` (393 impresiones y 9 clics en Search Console del 1 al 12 de diciembre) y los `meta refresh` de GitHub Pages por redirecciones 301 reales.

---

## 1. Sistema de reseñas en Google (objetivo: de 6 a 30–50 reseñas)

Cada cliente satisfecho que recoge una pieza o recibe un pedido es una reseña potencial. Con 2 o 3 reseñas nuevas al mes de forma constante se supera a la mayoría de talleres de la zona.

### Plantilla de WhatsApp tras entregar un trabajo

Enviar el mismo día o al día siguiente de la entrega, cuando el cliente ya tiene la pieza en la mano:

```text
Hola [Nombre], soy Vicente de Lasercom. Espero que te haya quedado bien el trabajo. Si tienes un minuto y te ha gustado el resultado, nos ayuda muchísimo una reseña en Google para que otros clientes de Valencia nos encuentren:

https://www.google.com/maps?cid=12242357149241341378

¡Muchas gracias!
```

> **Atajo directo a la ventana de reseña:** si quieres que al tocar el enlace se abra directamente el cuadro de escribir reseña (sin tener que pulsar el botón "Escribir una reseña" en Maps), puedes usar el enlace directo guardado en la web: `https://g.page/r/CcJ1_uX2luWpEBM/review`.

### Plaquita grabada con QR en el mostrador del taller

- [ ] Grabar en el propio taller una plaquita de madera (contrachapado de abedul) o metacrilato con un código QR que apunte a `https://g.page/r/CcJ1_uX2luWpEBM/review` (o a `https://www.google.com/maps?cid=12242357149241341378`).
- [ ] Texto sugerido en la placa: *"¿Te ha gustado tu pieza? Escanea el código y cuéntanos tu experiencia en Google."*
- [ ] Colocarla junto al mostrador de recogida: sirve a la vez como muestra real del acabado láser y elimina fricción cuando el cliente recoge su encargo.

### Cómo responder a cada reseña

Responder siempre en 24–48 horas, con tono cercano y natural, mencionando el **material o tipo de trabajo real** que hizo el cliente y **Valencia / Riba-roja de Túria** (sin repetir siempre la misma frase ni meter palabras clave forzadas).

- **Estructura para una reseña positiva:** agradecer por su nombre + mencionar el trabajo real + despedida abierta para futuros encargos.
  - *Ejemplo de esquema:* "Muchas gracias, [Nombre]. Nos alegra que quedaras contento con el [grabado láser en metal / corte láser en madera / grabado de copas]. Aquí nos tienes en el taller de Riba-roja (Valencia) para el próximo proyecto."
- **Estructura para una reseña crítica o neutra:** agradecer el comentario + explicar brevemente si hubo algún matiz + ofrecer el teléfono del taller (`626 37 05 06`) para revisarlo directamente.

---

## 2. Optimización completa de Google Business Profile (GBP)

Entrar en el perfil de Google Business Profile de **Lasercom** y comprobar estos puntos:

- [ ] **Web principal con UTM:** `https://lasercom.es/?utm_source=google&utm_medium=organic&utm_campaign=gbp` (permite medir en GA4 cuántas visitas llegan desde el perfil de Google).
- [ ] **Horario habitual:** lunes a jueves de 9:00 a 13:30 y de 16:00 a 18:30; viernes de 9:00 a 13:30; sábados y domingos cerrado.
- [ ] **Festivos:** mantener los horarios especiales sincronizados con la lista de `src/lib/business.ts` (festivos nacionales, Comunitat Valenciana y Riba-roja de Túria).
- [ ] **Zonas de servicio:** Valencia, Riba-roja de Túria, Paterna, Manises, L'Eliana, Llíria, Quart de Poblet, Aldaia, Mislata y Burjassot.
- [ ] **Precios:** dejar el campo de precio vacío (cada presupuesto es personalizado).

### Servicios para dar de alta en GBP

Dar de alta los 13 servicios en **Editar perfil → Servicios** (y usar las URLs con UTM en publicaciones o enlaces de producto/servicio). Las descripciones salen directamente de los textos confirmados de la web:

| Servicio en GBP | Descripción breve (copiar y pegar) | URL con UTM |
| --- | --- | --- |
| Corte y grabado láser en madera | Nombres, piezas caladas, cajas y regalos en madera maciza, contrachapado o DM. | `https://lasercom.es/impresion-corte-grabado-laser-madera/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Corte y grabado láser en metacrilato | Rótulos, placas, letras, trofeos, expositores y maquetas con cantos pulidos. | `https://lasercom.es/corte-grabado-laser-cristal-metacrilato/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Grabado láser en cristal y copas | Copas, botellas, jarras y espejos con un grabado esmerilado que no se borra. | `https://lasercom.es/grabado-laser-cristal-copas/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Corte y grabado láser en piel y cuero | Logotipos, escudos y nombres en carteras, llaveros, cinturones y marroquinería. | `https://lasercom.es/corte-grabado-laser-piel-cuero/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Grabado y marcado láser en metal | Placas, chapas, números de serie y códigos QR en acero, aluminio, latón y más. | `https://lasercom.es/corte-grabado-laser-metal-acero/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Grabado y marcado láser en plástico | Logotipos, números de serie, referencias y QR grabados en piezas y carcasas de plástico. | `https://lasercom.es/grabado-laser-plastico/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Marcado láser industrial | Números de serie, códigos de barras, QR y logotipos en piezas, y piezas cortadas a medida. | `https://lasercom.es/marcado-laser-industrial/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Merchandising y regalos de empresa | Tu logotipo en regalos, packaging y artículos promocionales, en tiradas cortas o largas. | `https://lasercom.es/merchandising-grabado-laser-empresas/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Regalos personalizados para bodas y eventos | Detalles para invitados, copas, meseros y decoración con nombres y fechas. | `https://lasercom.es/regalos-personalizados-bodas-eventos/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Grabado láser en joyería | Nombres, fechas y fotos en pulseras, anillos, medallas y colgantes de oro y plata. | `https://lasercom.es/grabado-laser-joyeria/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Letras corporativas y rótulos | Letras cortadas, logotipos y rótulos para fachadas, despachos e interiores. | `https://lasercom.es/letras-corporativas-corte-laser/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Corte láser para decoración y maquetas | Abanicos, peanas, maquetas y piezas decorativas para hogar, eventos y marcas. | `https://lasercom.es/corte-laser-decoracion/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Corte y grabado láser personalizado | Tu diseño, en el material que elijas: una pieza o una tirada completa. | `https://lasercom.es/corte-grabado-laser-personalizado/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |

### Rutina semanal de 5 minutos (todos los viernes)

- [ ] Hacer 1 o 2 fotos con el móvil a piezas reales que hayan salido esa semana (con buena luz, fondo limpio y sin datos confidenciales de clientes) y subirlas al perfil de Google Business Profile.
- [ ] Si hay un trabajo llamativo, subirlo como **Actualización (Novedad)** en GBP enlazando a la página de servicio correspondiente de la tabla anterior.
- [ ] Responder cualquier reseña o pregunta pendiente en el perfil.

---

## 3. Checklist de altas en directorios y backlinks locales (Valencia e industria)

### Datos NAP de referencia (copiar y pegar siempre idénticos)

Google cruza estos datos entre la web, el perfil de Maps y los directorios. Usar exactamente el mismo texto en todos sitios:

```text
Nombre comercial: Lasercom
Titular: Vicente José Codosero García
Dirección: Polígono Industrial El Oliveral, calle L, nave 41, 46394 Riba-roja de Túria, Valencia
Teléfono móvil / WhatsApp: +34 626 37 05 06 (626 37 05 06)
Teléfono fijo: +34 96 184 90 17 (96 184 90 17)
Correo: lasercom@lasercom.es
Web: https://lasercom.es/
Horario: Lunes a jueves 09:00–13:30 y 16:00–18:30; viernes 09:00–13:30
Google Maps: https://www.google.com/maps?cid=12242357149241341378
Coordenadas: 39.4755102, -0.5303971
```

### Altas prioritarias en directorios

- [ ] **Apple Business Connect** (`businessconnect.apple.com`): posiciona el taller en Apple Maps (muy usado desde iPhone para llegar al polígono).
- [ ] **Bing Places for Business** (`bingplaces.com`): permite importar directamente los datos desde Google Business Profile.
- [ ] **Polígono Industrial El Oliveral / FEPEVAL** (`fepeval.com` y directorio de la asociación de empresarios del Polígono El Oliveral): enlace local de máxima relevancia geográfica e industrial.
- [ ] **Cámara de Comercio de Valencia** (`camaravalencia.com`): comprobar ficha o directorio de empresas de la provincia.
- [ ] **Europages** (`europages.es`): directorio B2B europeo muy visible para búsquedas de marcado industrial y corte láser.
- [ ] **Kompass** (`es.kompass.com`): directorio industrial B2B con ficha gratuita y enlace a `https://lasercom.es/`.
- [ ] **Páginas Amarillas** (`paginasamarillas.es`): revisar si ya existe una ficha antigua (posiblemente con `http://www.lasercom.es`) y actualizarla con los datos NAP exactos y `https://lasercom.es/`.

### 3 vías reales para conseguir enlaces locales en Valencia

1. **Estudios de arquitectura y entorno UPV (maquetas):** contactar con estudios de arquitectura locales, asociaciones de estudiantes o tablones de recursos de la ETSA (Universitat Politècnica de València) ofreciendo el servicio de corte láser de maquetas en metacrilato y madera (`/corte-laser-decoracion/` y `/corte-grabado-laser-cristal-metacrilato/`).
2. **Wedding planners y proveedores de bodas en Valencia:** proponer a organizadores de bodas, floristerías y fincas de eventos de Valencia incluir a Lasercom en su lista de proveedores recomendados de detalles personalizados, copas grabadas y meseros (`/regalos-personalizados-bodas-eventos/`).
3. **Clientes y colaboradores del polígono y Valencia:** cuando se haga un trabajo destacado para una empresa, marca, restaurante o comisión fallera que publique el proyecto en su web o blog, pedir una mención con enlace a `https://lasercom.es/`.

---

## 4. Configuración pendiente en Cloudflare (`lasercom.es`)

La zona DNS de `lasercom.es` está actualmente en una cuenta de Cloudflare distinta a `josemaria.martinez@kaizencode.es`. Hay tres ajustes pendientes que cierran el traspaso de autoridad SEO y mejoran la analítica.

### A. Redirect Rule 301 de un solo salto (`www` → raíz HTTPS)

Search Console aún muestra impresiones y clics en `http://www.lasercom.es/` (393 impresiones y 9 clics del 1 al 12 de diciembre de 2026). Con esta regla cualquier petición a `http://www.lasercom.es/...` o `https://www.lasercom.es/...` salta directamente en **un único 301** a `https://lasercom.es/...`:

1. [ ] Comprobar en **DNS → Records** que el registro `www` está en modo **Proxied** (nube naranja) para que Cloudflare intercepte el tráfico.
2. [ ] Comprobar en **SSL/TLS → Edge Certificates** que **Always Use HTTPS** está activado (cubre `http://lasercom.es/*` → `https://lasercom.es/*`).
3. [ ] Ir a **Rules → Redirect Rules → Create rule**:
   - **Rule name:** `Redirect www to apex HTTPS`
   - **When incoming requests match:** Custom filter expression:
     ```text
     (http.host eq "www.lasercom.es")
     ```
   - **Then → URL redirect:**
     - **Type:** `Dynamic`
     - **Expression:**
       ```text
       concat("https://lasercom.es", http.request.uri.path)
       ```
     - **Status code:** `301`
     - **Preserve query string:** activado (`true`)
4. [ ] Guardar y comprobar con `curl -I http://www.lasercom.es/` que devuelve `HTTP/1.1 301` con `Location: https://lasercom.es/` en un solo salto.

### B. Bulk Redirects 301 (sustituir los `meta refresh` de GitHub Pages)

GitHub Pages sirve las URLs antiguas secundarias como HTTP 200 con `<meta http-equiv="refresh">`. Crear una lista en **Account Home → Bulk Redirects → Create Bulk Redirect List** (y asociarla a una Bulk Redirect Rule) convierte las 21 redirecciones de `astro.config.mjs` en **301 reales** en el borde de Cloudflare.

| URL antigua (`source_url`) | Destino (`target_url`) | Código |
| --- | --- | --- |
| `lasercom.es/inicio` | `https://lasercom.es/` | 301 |
| `lasercom.es/index.htm` | `https://lasercom.es/` | 301 |
| `lasercom.es/grabadolaser.htm` | `https://lasercom.es/` | 301 |
| `lasercom.es/grabado-laser` | `https://lasercom.es/` | 301 |
| `lasercom.es/blog` | `https://lasercom.es/guias/` | 301 |
| `lasercom.es/blog-2` | `https://lasercom.es/guias/` | 301 |
| `lasercom.es/lasercom-estrena-nueva-web` | `https://lasercom.es/` | 301 |
| `lasercom.es/2015/07/03/hola-mundo` | `https://lasercom.es/` | 301 |
| `lasercom.es/2015/08/07/entrada-2` | `https://lasercom.es/` | 301 |
| `lasercom.es/author/moon` | `https://lasercom.es/` | 301 |
| `lasercom.es/category/sin-categoria` | `https://lasercom.es/` | 301 |
| `lasercom.es/contacto.htm` | `https://lasercom.es/contacto/` | 301 |
| `lasercom.es/decoracion` | `https://lasercom.es/corte-laser-decoracion/` | 301 |
| `lasercom.es/decoracion.htm` | `https://lasercom.es/corte-laser-decoracion/` | 301 |
| `lasercom.es/madera` | `https://lasercom.es/impresion-corte-grabado-laser-madera/` | 301 |
| `lasercom.es/cristal-y-metacrilato` | `https://lasercom.es/corte-grabado-laser-cristal-metacrilato/` | 301 |
| `lasercom.es/piel` | `https://lasercom.es/corte-grabado-laser-piel-cuero/` | 301 |
| `lasercom.es/grabado-laser-para-piel` | `https://lasercom.es/corte-grabado-laser-piel-cuero/` | 301 |
| `lasercom.es/metal` | `https://lasercom.es/corte-grabado-laser-metal-acero/` | 301 |
| `lasercom.es/prueba-tu-grabado` | `https://lasercom.es/` | 301 |
| `lasercom.es/en/try-your-engraving` | `https://lasercom.es/en/` | 301 |

**CSV listo para importar en Cloudflare Bulk Redirects** (guardar como `lasercom-redirects.csv` y subir desde *Import CSV*; el panel cubre automáticamente con y sin barra final `/`, salvo que se desactive):

```csv
lasercom.es/inicio,https://lasercom.es/,301
lasercom.es/index.htm,https://lasercom.es/,301
lasercom.es/grabadolaser.htm,https://lasercom.es/,301
lasercom.es/grabado-laser,https://lasercom.es/,301
lasercom.es/blog,https://lasercom.es/guias/,301
lasercom.es/blog-2,https://lasercom.es/guias/,301
lasercom.es/lasercom-estrena-nueva-web,https://lasercom.es/,301
lasercom.es/2015/07/03/hola-mundo,https://lasercom.es/,301
lasercom.es/2015/08/07/entrada-2,https://lasercom.es/,301
lasercom.es/author/moon,https://lasercom.es/,301
lasercom.es/category/sin-categoria,https://lasercom.es/,301
lasercom.es/contacto.htm,https://lasercom.es/contacto/,301
lasercom.es/decoracion,https://lasercom.es/corte-laser-decoracion/,301
lasercom.es/decoracion.htm,https://lasercom.es/corte-laser-decoracion/,301
lasercom.es/madera,https://lasercom.es/impresion-corte-grabado-laser-madera/,301
lasercom.es/cristal-y-metacrilato,https://lasercom.es/corte-grabado-laser-cristal-metacrilato/,301
lasercom.es/piel,https://lasercom.es/corte-grabado-laser-piel-cuero/,301
lasercom.es/grabado-laser-para-piel,https://lasercom.es/corte-grabado-laser-piel-cuero/,301
lasercom.es/metal,https://lasercom.es/corte-grabado-laser-metal-acero/,301
lasercom.es/prueba-tu-grabado,https://lasercom.es/,301
lasercom.es/en/try-your-engraving,https://lasercom.es/en/,301
```

> **Nota:** en **DNS → Records**, el registro raíz `lasercom.es` también debe estar en modo **Proxied** (nube naranja) para que las Bulk Redirects se ejecuten antes de llegar a GitHub Pages.

### C. Activar Cloudflare Web Analytics (sin cookies) y dar acceso a José María

- [ ] **Cloudflare Web Analytics (sin cookies):** en el panel de Cloudflare → **Analytics & Logs → Web Analytics → Add a site** → seleccionar `lasercom.es` (como el dominio pasa por Cloudflare en modo Proxied, se inyecta automáticamente sin tocar el código y sin requerir consentimiento de cookies, lo que permite ver el tráfico real incluso de quienes rechazan cookies en GA4).
- [ ] **Acceso para José María:** en el panel de Cloudflare → **Manage Account → Members → Invite** → añadir `josemaria.martinez@kaizencode.es`:
  - Rol **Read Only** si solo se quiere permitir revisar métricas, DNS y reglas.
  - Rol **Domain Administrator** (o **Administrator**) si quieres que José María configure directamente las reglas de redirección y Web Analytics.

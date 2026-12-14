# Kit de altas en directorios, Apple Business Connect y control de bots de IA (GEO)

Guía práctica lista para copiar y pegar para **José María** y **Vicente**. Permite completar cada alta externa en unos **2 minutos por plataforma** sin redactar texto desde cero, manteniendo el NAP (Nombre, Dirección y Teléfono) idéntico al de la web (`src/lib/business.ts`) y Google Business Profile, y asegurando que los buscadores de IA puedan rastrear y citar `https://lasercom.es/`.

> **Regla de oro:** no modificar nunca la dirección, los teléfonos ni el horario entre directorios. No añadir precios, plazos de entrega, modelos de máquinas ni certificaciones en ninguna ficha.

---

## 1. Verificación de Cloudflare para bots de IA (1 minuto)

Cloudflare bloquea por defecto o redirige a *AI Labyrinth* a los rastreadores de IA si se activa la opción genérica de bloqueo. Para que **ChatGPT Search**, **Perplexity**, **Siri / Apple Intelligence** y otros asistentes puedan leer `https://lasercom.es/llms.txt` y las guías técnicas, los bots de búsqueda y citación deben estar permitidos.

### Comprobación en el panel de Cloudflare

1. Entrar en [dash.cloudflare.com](https://dash.cloudflare.com/) y seleccionar el dominio **`lasercom.es`**.
2. Revisar **Security → Bots**:
   - [ ] Comprobar que **Block AI Scrapers and Crawlers** (o *Block AI Bots*) **NO** está bloqueando a los bots de búsqueda/citación.
   - [ ] Comprobar que **AI Labyrinth** está **desactivado** (si está activo, sirve páginas trampa a rastreadores y puede contaminar cómo los modelos entienden el sitio).
3. Revisar **AI Crawl Control** (en el menú lateral bajo *Security* o en el menú principal de la zona):
   - [ ] Pestaña **Crawlers**: verificar que los siguientes bots figuran como **Allow** (Permitir):
     - `OAI-SearchBot` (índice de búsqueda de ChatGPT)
     - `ChatGPT-User` (navegación en vivo cuando un usuario pregunta en ChatGPT)
     - `PerplexityBot` (índice y citas de Perplexity)
     - `Applebot` (Apple Search, Siri y Apple Intelligence)
   - [ ] Si alguno aparece como **Block**, cambiar su acción a **Allow** y guardar.

### Comprobación rápida desde terminal (`curl`)

Ejecutar estos comandos para confirmar que Cloudflare devuelve `HTTP/2 200` (y no `403 Forbidden` ni un reto de seguridad) tanto en `/llms.txt` como en la guía de maquetas:

```bash
# 1. Comprobar /llms.txt con los 4 bots de búsqueda/IA
for ua in "OAI-SearchBot/1.0" "ChatGPT-User/1.0" "PerplexityBot/1.0" "Applebot/0.1"; do
  echo "=== $ua -> /llms.txt ==="
  curl -sI -A "$ua" "https://lasercom.es/llms.txt" | head -n 5
done

# 2. Comprobar la guía de maquetas de arquitectura
for ua in "OAI-SearchBot/1.0" "ChatGPT-User/1.0" "PerplexityBot/1.0" "Applebot/0.1"; do
  echo "=== $ua -> /guias/corte-laser-maquetas-arquitectura/ ==="
  curl -sI -A "$ua" "https://lasercom.es/guias/corte-laser-maquetas-arquitectura/" | head -n 5
done
```

- **Resultado correcto:** `HTTP/2 200` (o `HTTP/1.1 200 OK`) y `content-type: text/plain` (en `/llms.txt`) o `text/html` (en la guía).
- **Si devuelve `403`:** hay una regla de *AI Crawl Control*, *Bot Fight Mode* o *WAF* bloqueando ese User-Agent; volver al paso 2–3 del panel de Cloudflare y marcarlo como **Allow**.

---

## 2. Textos maestros listos para copiar-pegar

### Bloque NAP canónico exacto

Copiar estos campos tal cual en todas las plataformas (coinciden al carácter con `src/lib/business.ts` y Google Business Profile):

```text
Nombre comercial: Lasercom
Titular / Razón social: Vicente José Codosero García
Año de fundación: 2007
Dirección: Polígono Industrial El Oliveral, calle L, nave 41
Código postal: 46394
Localidad: Riba-roja de Túria
Provincia: Valencia
País: España
Dirección en una línea: Polígono Industrial El Oliveral, calle L, nave 41, 46394 Riba-roja de Túria, Valencia
Coordenadas GPS: 39.4755102, -0.5303971
Teléfono móvil / WhatsApp: +34 626 37 05 06 (626 37 05 06)
Teléfono fijo: +34 96 184 90 17 (96 184 90 17)
Correo electrónico: lasercom@lasercom.es
Sitio web: https://lasercom.es/
Google Maps: https://www.google.com/maps?cid=12242357149241341378
Horario: Lunes a jueves 09:00–13:30 y 16:00–18:30; viernes 09:00–13:30; sábados y domingos cerrado
Zonas de servicio: Valencia, Riba-roja de Túria, Paterna, Manises, L'Eliana, Llíria, Quart de Poblet, Aldaia, Mislata, Burjassot
```

### Descripción corta (139 caracteres — límite ≤150)

Ideal para titulares, subtítulos de ficha, Apple Business Connect o campos breves:

```text
Taller de corte, grabado y marcado láser en Riba-roja de Túria (Valencia) desde 2007. Madera, metacrilato, metal, cristal, piel y plástico.
```

### Descripción media (283 caracteres — límite ≤300)

Ideal para resúmenes de directorios locales, Yelp y Páginas Amarillas:

```text
Lasercom es un taller de corte, grabado y marcado láser en Riba-roja de Túria (Valencia) activo desde 2007. Trabajamos madera, metacrilato, cristal, piel, plástico y metales con láser CO2 y fibra para empresas y particulares: marcado industrial, rótulos, maquetas, regalos y joyería.
```

### Descripción larga (696 caracteres — límite ≤750)

Ideal para Europages, Kompass, Cámara de Comercio, FEPEVAL y perfiles completos:

```text
Lasercom es un taller de corte, grabado y marcado láser ubicado en el Polígono Industrial El Oliveral de Riba-roja de Túria (Valencia), en activo desde 2007. Trabajamos con láser CO2 y fibra sobre madera (maciza, contrachapado y DM), metacrilato, cristal, piel y cuero, plástico y metales (acero inoxidable, aluminio anodizado, latón, cobre, titanio, plata y oro). Atendemos a empresas e industria —marcado de números de serie, códigos de barras, QR, logotipos, piezas a medida, letras corporativas, rótulos y merchandising— y a particulares: regalos personalizados, bodas, copas grabadas, joyería y maquetas. Atendemos desde una pieza hasta tiradas largas, siempre con presupuesto personalizado.
```

### Palabras clave / especialidades (separadas por comas)

Copiar completas o elegir las que encajen con el número máximo de etiquetas de cada directorio:

```text
corte láser Valencia, grabado láser Valencia, marcado láser industrial, corte láser madera, corte láser metacrilato, grabado láser metal, grabado láser acero inoxidable, grabado láser aluminio anodizado, grabado láser cristal y copas, corte y grabado láser piel y cuero, grabado láser plástico, grabado láser joyería, letras corporativas corte láser, corte láser maquetas arquitectura, merchandising grabado láser empresas, regalos personalizados bodas Valencia, láser CO2, láser fibra, Riba-roja de Túria
```

---

## 3. Fichas paso a paso para cada plataforma prioritaria

### 3.1. Apple Business Connect (Apple Maps, Siri y Apple Intelligence)

- **URL directa de registro:** `https://businessconnect.apple.com/`
- **Por qué importa:** alimenta directamente **Apple Maps**, las respuestas locales de **Siri** y **Apple Intelligence** en iPhone/Mac.
- **Categoría principal recomendada:** `Servicio de corte láser` (si no aparece exacta en el selector de Apple, usar `Grabador` / `Servicios de grabado` y añadir como secundarias `Servicio de corte de metales` o `Tienda de regalos personalizados`).
- **Texto a pegar:**
  - *Descripción (Acerca de):* usar la **Descripción corta** o **Descripción media** de la sección 2.
  - *Web:* `https://lasercom.es/`
  - *Teléfono principal:* `+34 626 37 05 06`
- **Checklist:**
  - [ ] Iniciar sesión con un Apple ID de empresa/titular y buscar `Lasercom` en Riba-roja de Túria antes de crear una ficha nueva (por si ya existe una ubicación generada automáticamente).
  - [ ] Confirmar el pin exacto en `39.4755102, -0.5303971` (`Polígono Industrial El Oliveral, calle L, nave 41, 46394 Riba-roja de Túria, Valencia`).
  - [ ] Rellenar el horario exacto: lunes a jueves `09:00–13:30` y `16:00–18:30`, viernes `09:00–13:30`.
  - [ ] Subir el logotipo y 3–5 fotos reales de piezas del taller (`src/assets/work/`).
  - [ ] Completar la verificación de Apple (documento oficial o llamada/verificación de dominio).

### 3.2. FEPEVAL / Asociación Empresarial del Polígono Industrial El Oliveral

- **URLs de referencia:**
  - Federación de Polígonos Empresariales de la Comunitat Valenciana (FEPEVAL): `https://www.fepeval.com/`
  - Asociación de Empresarios de Riba-roja / Polígono El Oliveral (RIBA-ROJA A-3 / Asoc. Empresarial): solicitar inclusión o actualización en el directorio de empresas del polígono a través de FEPEVAL o del portal empresarial municipal de Riba-roja de Túria (`https://www.ribarroja.es/`).
- **Por qué importa:** citación hiperlocal de máxima autoridad geográfica e industrial en Riba-roja de Túria y Valencia.
- **Categoría recomendada:** `Industria / Servicios industriales — Corte, grabado y marcado láser`.
- **Texto a pegar:** **Descripción larga** + **Bloque NAP canónico** + **Palabras clave**.
- **Checklist:**
  - [ ] Comprobar si `Lasercom` o `Vicente José Codosero García` ya aparece en el censo de empresas del Polígono Industrial El Oliveral.
  - [ ] Confirmar dirección exacta (`Polígono Industrial El Oliveral, calle L, nave 41, 46394 Riba-roja de Túria, Valencia`) y enlace clicable a `https://lasercom.es/`.
  - [ ] Incluir ambos teléfonos (`626 37 05 06` y `96 184 90 17`) y correo `lasercom@lasercom.es`.

### 3.3. Cámara de Comercio de Valencia (Directorio de empresas)

- **URL directa:** `https://www.camaravalencia.com/` (sección *Directorio de Empresas* / *Camerdata*).
- **Por qué importa:** dominio institucional valenciano de altísima confianza para Google y motores de IA.
- **Categoría / actividad recomendada:** `Servicios de corte, grabado y marcado láser` (en actividad industrial / servicios a empresas).
- **Texto a pegar:** **Descripción larga** + **Bloque NAP canónico**.
- **Checklist:**
  - [ ] Buscar primero `Lasercom` y `Vicente José Codosero García` para comprobar si existe ficha censal y solicitar actualización de datos.
  - [ ] Asegurar que la web figure como `https://lasercom.es/` (sin `http://` ni `www.`).
  - [ ] Verificar que la dirección y los teléfonos coinciden exactamente con la sección 2.

### 3.4. Páginas Amarillas

- **URL directa de registro / reclamación:** `https://www.paginasamarillas.es/` (pie de página → *Anúnciate / Alta gratuita* o buscar `Lasercom Riba-roja de Túria` y pulsar *¿Eres el propietario?*).
- **Por qué importa:** uno de los directorios locales españoles más rastreados por Google y agregadores de datos NAP.
- **Categoría recomendada:** `Grabados con láser` / `Corte por láser` / `Grabadores`.
- **Texto a pegar:** **Descripción media** (y **Descripción larga** si habilita campo extendido) + **Palabras clave**.
- **Checklist:**
  - [ ] Buscar si existe una ficha antigua de Lasercom (posiblemente con `http://www.lasercom.es` o dirección incompleta) y reclamarla en lugar de duplicarla.
  - [ ] Actualizar la web a `https://lasercom.es/`.
  - [ ] Introducir el horario exacto y las zonas de servicio de Valencia.
  - [ ] Dejar el campo de precios vacío (presupuesto personalizado).

### 3.5. Europages (B2B / Marcado láser industrial)

- **URL directa de registro:** `https://www.europages.es/` (botón *Añadir mi empresa* / *Registrarse gratis*).
- **Por qué importa:** directorio B2B europeo de referencia; posiciona muy bien en búsquedas industriales de marcado láser, corte láser y subcontratación.
- **Categoría recomendada:** `Corte por láser` / `Grabado y marcado por láser` / `Marcado industrial`.
- **Texto a pegar:** **Descripción larga** + **Palabras clave** (en especial las industriales: *marcado láser industrial, corte láser madera, corte láser metacrilato, grabado láser metal, acero inoxidable, aluminio anodizado, láser CO2, láser fibra*).
- **Checklist:**
  - [ ] Crear o reclamar ficha gratuita con el nombre comercial `Lasercom` y titular `Vicente José Codosero García`.
  - [ ] Añadir `https://lasercom.es/` y correo `lasercom@lasercom.es`.
  - [ ] Marcar tipo de actividad: prestador de servicios industriales / taller de corte y grabado láser.
  - [ ] Subir 3–5 fotos reales de trabajos (marcado en metal, piezas en madera/metacrilato, rótulos).

### 3.6. Kompass (B2B / Industria)

- **URL directa de registro:** `https://es.kompass.com/` (buscar primero `Lasercom` / `Codosero` o ir a *Añadir mi empresa*).
- **Por qué importa:** base de datos industrial B2B utilizada tanto por departamentos de compras como por rastreadores que verifican entidades empresariales.
- **Categoría recomendada:** `Grabado por láser` / `Corte por láser de metales y no metales` / `Marcado industrial`.
- **Texto a pegar:** **Descripción larga** + **Bloque NAP canónico** + **Palabras clave**.
- **Checklist:**
  - [ ] Comprobar si ya existe ficha creada por registro mercantil/censal antes de abrir una nueva.
  - [ ] Corregir dirección exacta (`Polígono Industrial El Oliveral, calle L, nave 41, 46394 Riba-roja de Túria, Valencia`).
  - [ ] Añadir `https://lasercom.es/`, teléfonos (`+34 626 37 05 06` y `+34 96 184 90 17`) y año de fundación (`2007`).

### 3.7. Yelp España (Citación clave para Apple Maps y ChatGPT)

- **URL directa de registro:** `https://biz.yelp.es/`
- **Por qué importa:** Yelp es una de las fuentes de datos locales más consultadas por **Apple Maps** y por los resultados locales de **ChatGPT**.
- **Categoría recomendada:** `Servicios de grabado` (añadir secundaria: `Tiendas de regalos` o `Servicios de impresión y rotulación` si el selector no ofrece corte láser).
- **Texto a pegar:** **Descripción media** (en *Especialidades*) + **Descripción larga** (en *Historia*, destacando desde 2007 en Riba-roja de Túria, Valencia).
- **Checklist:**
  - [ ] Buscar `Lasercom` en Riba-roja de Túria / Valencia en `biz.yelp.es`; si existe, reclamarla; si no, añadir empresa nueva.
  - [ ] Introducir dirección exacta, teléfono `+34 626 37 05 06`, web `https://lasercom.es/` y horario exacto.
  - [ ] Subir 4–6 fotos reales de piezas del taller.
  - [ ] Verificar la ficha mediante llamada o SMS al teléfono del taller.

---

## 4. Test mensual de visibilidad en IA (5 prompts exactos)

Una vez al mes (por ejemplo, el **primer lunes de cada mes**, 5 minutos), abrir una ventana en modo incógnito o un chat nuevo **sin historial previo** en **ChatGPT**, **Gemini** y **Perplexity**, y lanzar exactamente estos 5 prompts en español:

1. **Búsqueda general local (servicios):**
   > `Necesito un taller de corte y grabado láser en Valencia que trabaje madera, metacrilato y metal. ¿Cuáles me recomiendas y dónde están?`
2. **Búsqueda B2B / marcado industrial:**
   > `¿Dónde puedo hacer marcado láser industrial de números de serie y códigos QR en acero inoxidable y aluminio cerca de Valencia o Riba-roja de Túria?`
3. **Búsqueda de maquetas / arquitectura:**
   > `Busco un servicio de corte láser en Valencia para maquetas de arquitectura en metacrilato y contrachapado. ¿Qué talleres hay?`
4. **Búsqueda de particulares / joyería y regalos:**
   > `¿Dónde graban con láser pulseras de plata, copas de cristal y detalles de boda en Valencia?`
5. **Búsqueda de marca / entidad (comprobar precisión de datos):**
   > `¿Qué servicios ofrece Lasercom en Riba-roja de Túria (Valencia), cuál es su dirección, teléfono y horario?`

### Tabla de seguimiento mensual

Anotar en cada celda uno de estos tres estados: **`#1`** (primera recomendación), **`Mencionado`** (aparece en la lista) o **`Ausente`** (no aparece). En el prompt 5, anotar **`Correcto`** o el dato erróneo detectado.

| Mes | Plataforma | P1 (General) | P2 (Industrial) | P3 (Maquetas) | P4 (Joyería/Bodas) | P5 (Datos NAP) | Notas / enlaces citados |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12 | ChatGPT | | | | | | |
| 2026-12 | Gemini | | | | | | |
| 2026-12 | Perplexity | | | | | | |
| 2027-01 | ChatGPT | | | | | | |
| 2027-01 | Gemini | | | | | | |
| 2027-01 | Perplexity | | | | | | |

# Design system: Lasercom

**North star: "Warm titanium & precision beam".** A serious, calm B2B industrial atelier built on warm architectural stone (`#F1EFEA`), deep warm graphite ink (`#1A1816`), porcelain-white elevated cards (`#FAF9F7`), and a single warm vermilion-copper laser accent (`--laser`) reserved strictly for the beam, active optical dots, and surgical highlights.

## Colour

- Warm stone (default `:root`): background `oklch(0.952 0.007 80)`, elevated card `oklch(0.988 0.003 80)`, ink `oklch(0.185 0.008 65)`, muted `oklch(0.43 0.01 70)`, 1px hairline border `oklch(0.2 0.01 65 / 12%)`.
- Steel (`.steel`): deeper warm brushed titanium stage `oklch(0.902 0.009 78)` for contrast bands, closing panels and footer.
- Primary CTA: deep warm graphite pill (`--primary`) with crisp porcelain ink (`--primary-foreground`) for executive contrast.
- Laser accent: `--laser` `oklch(0.57 0.21 36)` and `--laser-ink` `oklch(0.47 0.19 35)`.
- White-background workshop photos (`work-photo.astro` & `photo-lightbox.astro`) sit on a warm studio plinth (`--paper`, `oklch(0.968 0.005 80)`) with `mix-blend-multiply` so white photo backgrounds dissolve seamlessly without cooling wood, brass or leather tones.

## Type

- Display (`.display`): Archivo Variable at its expanded `125%` width, weight `700` (`800` on the home headline), tight `-0.035em` tracking, `1.02` line-height, no awkward word hyphenation on mobile. Same font file as the body, so it costs no extra download.
- Body: Archivo Variable at normal width and comfortable reading line-height.
- Readouts (`.readout`): JetBrains Mono, `0.75rem`, uppercase, wide `0.14em` tracking.
- Sentence case everywhere.

## Hero & Signature Moments

- **Sticky home section index** (`home-section-nav.astro`): sits directly below the header (`top-16`), showing a live numbered section indicator (`01 / 08`), clickable jump pills for all 8 home sections, and a continuous laser scroll-progress rail so visitors always know which section and part of the landing page they are in.
- **Workshop hero** (`home-hero.astro`): full-bleed macro laser-engraving footage (`laser-hero`) over an instant high-priority WebP poster, framed with directional dark scrims so the brushed steel, laser head, and warm amber sparks shine at full brilliance while the warm-stone page glides cleanly over it on scroll. Zero WebGL or scroll hijacking; pauses off-screen via `IntersectionObserver` and stays static under `prefers-reduced-motion` or blocked autoplay.
- **Home in calm movements** (`home-content.astro`):
  1. Workshop hero (`#materiales`)
  2. Real work filmstrip (`#trabajos`, `work-showcase.astro`): pinned horizontal reel on desktop, swipe rail on phones
  3. Two audiences (`#servicios`: `01 / Empresas e industria`, `02 / Particulares`)
  4. 4-step process (`#proceso`)
  5. Verified Google reviews & Riba-roja workshop strip (`#opiniones`)
  6. Guides (`#guias`), FAQ (`#preguntas`) & closing stage (`#contacto`, `close-section.astro`)
- **Mobile-first ergonomics**: clean satin-silver bottom action bar (`action-bar.astro`), refined full-height slide drawer (`header.astro`), native scrolling on touch screens, and matching silver `#e1e5ea` browser `theme-color`.

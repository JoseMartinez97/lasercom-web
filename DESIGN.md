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

- **Grounds**: the home alternates three. *Night* (`.night`, hero, work reel, visit band, footer) lets pieces and beam carry the light; *stone* (the default) is for choosing and reading; *beam* (`.beam`) floods the closing panel, once per page. Sections on night or beam carry `data-ground="night"` and the header (`header.astro`) follows the ground it is over.
- **Hero** (`home-hero.astro`): full screen under a clear header. Headline low and large, beam working above it. Phones get their own tall crop of the poster and no autoplay.
- **Work reel** (`work-showcase.astro`): big frames of different widths straight on the ground, no cards; pinned and moved by the scroll on desktop, swipe rail on phones.
- **Materials** (`materials-index.astro`), the signature object: six oversized links; pointing at one cuts its piece into the stage behind a laser line. Rows with their own photo on phones.
- **Then**: two audiences with a real photo each, four steps in one view, the Google score in large type, the workshop (`visitPhoto` in `home-content.astro` waits for a photo by the owner), three guides, FAQ, closing panel.
- **No decoding text**: readouts never scramble. Titles of inner pages are readable from the first frame; the beam only passes over them.
- **Mobile-first ergonomics**: clean satin-silver bottom action bar (`action-bar.astro`), refined full-height slide drawer (`header.astro`), native scrolling on touch screens, and matching silver `#e1e5ea` browser `theme-color`.

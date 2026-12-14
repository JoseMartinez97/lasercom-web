import type { ServiceId } from "@/lib/services"

// Guides: plain answers to what people search before asking for a quote.
// Their titles and leads are in i18n/messages/guides.ts; the bodies are
// Markdown in src/content/guides/<lang>/<id>.md
export const guideIds = [
  "corte-o-grabado",
  "materiales",
  "preparar-archivo",
  "marcado-industrial",
  "acero-inoxidable",
  "joyeria-regalos",
  "bodas-eventos",
  "maquetas",
  "metacrilato",
  "madera",
] as const
export type GuideId = (typeof guideIds)[number]

export const guides: Record<
  GuideId,
  { es: string; en: string; photo: string; services: ServiceId[] }
> = {
  "corte-o-grabado": {
    es: "/guias/corte-o-grabado-laser/",
    en: "/en/guides/laser-cutting-vs-engraving/",
    photo: "mandala_cortado_laser",
    services: ["madera", "personalizado", "decoracion"],
  },
  materiales: {
    es: "/guias/materiales-corte-grabado-laser/",
    en: "/en/guides/laser-cutting-engraving-materials/",
    photo: "corte_laser_metacrilato_cristal_online_1",
    services: ["madera", "metacrilato", "piel", "metal", "plastico", "letras"],
  },
  "preparar-archivo": {
    es: "/guias/preparar-archivo-corte-laser/",
    en: "/en/guides/prepare-file-laser-cutting/",
    photo: "logo_laser",
    services: ["personalizado", "empresas", "letras"],
  },
  "marcado-industrial": {
    es: "/guias/marcado-laser-industrial-trazabilidad/",
    en: "/en/guides/industrial-laser-marking-traceability/",
    photo: "grabado_laser_placa_hospital",
    services: ["industrial", "metal", "plastico", "empresas"],
  },
  "acero-inoxidable": {
    es: "/guias/grabado-laser-acero-inoxidable/",
    en: "/en/guides/laser-engraving-stainless-steel/",
    photo: "tarjeta_casfid",
    services: ["metal", "industrial", "joyeria"],
  },
  "joyeria-regalos": {
    es: "/guias/grabar-joyas-regalos-laser/",
    en: "/en/guides/engraving-jewellery-gifts/",
    photo: "collar_perro_laser",
    services: ["joyeria", "personalizado", "bodas", "metal"],
  },
  "bodas-eventos": {
    es: "/guias/detalles-bodas-eventos-laser/",
    en: "/en/guides/personalised-wedding-event-favours/",
    photo: "grabado_en_crista",
    services: ["bodas", "cristal", "madera", "metacrilato", "decoracion"],
  },
  maquetas: {
    es: "/guias/corte-laser-maquetas-arquitectura/",
    en: "/en/guides/laser-cutting-architectural-models/",
    photo: "maqueta_escala_metacrilato_1",
    services: ["metacrilato", "madera", "personalizado", "decoracion"],
  },
  metacrilato: {
    es: "/guias/corte-laser-metacrilato/",
    en: "/en/guides/laser-cutting-acrylic/",
    photo: "grabado_laser_metacrilato_com",
    services: ["metacrilato", "letras", "decoracion", "personalizado"],
  },
  madera: {
    es: "/guias/corte-laser-madera/",
    en: "/en/guides/laser-cutting-wood/",
    photo: "grbrado_laser_pieza_madera_4",
    services: ["madera", "bodas", "decoracion", "personalizado"],
  },
}

// When the guides were last revised, for readers and for the Article data
export const guidesUpdated = "2026-12-14"

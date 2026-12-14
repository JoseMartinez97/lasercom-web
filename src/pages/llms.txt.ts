import type { APIRoute } from "astro"
import { business } from "@/lib/business"
import { guideIds, guides } from "@/lib/guides"
import { serviceIds, services } from "@/lib/services"
import { ui } from "@/i18n/ui"

// A plain summary for AI search tools (llmstxt.org), built from the same
// business data as the rest of the site so the details never drift
export const GET: APIRoute = ({ site }) => {
  const origin = site?.origin ?? "https://lasercom.es"
  const hours = business.hours
    .map((h) => `${h.days.join(", ")} ${h.opens}–${h.closes}`)
    .join("; ")
  const body = `# ${business.name}

> ${ui.en["home.description"]} Working since ${business.founded}.

- Address: ${business.street}, ${business.postalCode} ${business.locality}, ${business.region}, Spain
- Phone and WhatsApp: ${business.phone} · Landline: ${business.landline}
- Email: ${business.email}
- Hours: ${hours}
- Google Business Profile: ${business.mapsUrl}

## Capabilities & materials

- Metals (fibre laser): permanent engraving and marking on stainless steel (black laser annealing or deep engraving), anodised or lacquered aluminium, brass, copper, titanium, sterling silver and gold; sheet metal cutting up to 4 mm thick.
- CO2 laser cutting & engraving: solid wood, birch plywood, MDF, acrylic (PMMA — clear, coloured, matte and mirror with flame-polished edges), natural leather, and card/paper (also cork and fabric/felt).
- Glass: surface frosted engraving (not cutting) on wine glasses, champagne flutes, bottles, jugs and mirrors; each glass can carry a different name or logo.
- Plastics (fibre laser): permanent engraving and marking of logos, serial numbers, references and QR codes on plastic parts, housings and plates.
- Materials NOT worked on the CO2 laser: PVC, vinyl, polycarbonate and PVC-based synthetic leather.

## Service area

- Workshop in ${business.locality} (${business.street}, ${business.postalCode} ${business.region}), serving individuals and businesses across ${business.areaServed.join(", ")} and the Valencia metropolitan area.

## How to request a quote

- Single pieces or full production batches, for individuals and businesses; customer-supplied items accepted where suitable.
- No fixed price list: every job is quoted individually via WhatsApp (${business.phone}), phone (${business.phone} / ${business.landline}), email (${business.email}) or the [quote builder](${origin}/contacto/) ([English](${origin}/en/contact/)).
- Files: vector files (DXF, DWG, SVG, AI, EPS or vector PDF) at 1:1 scale in millimetres, or high-resolution JPG/PNG for photo engraving. If you do not have a vector file, a sketch, photo or text with measurements is enough — the workshop prepares the artwork.

## Pages

- [Home](${origin}/) ([English](${origin}/en/)): services, materials, recent work, reviews and FAQ
- [Work](${origin}/trabajos/) ([English](${origin}/en/work/)): real jobs from the workshop
- [Guides](${origin}/guias/) ([English](${origin}/en/guides/))
- [Contact and quote](${origin}/contacto/) ([English](${origin}/en/contact/))

## Services

${serviceIds.map((id) => `- [${ui.en[`svc.${id}.h1`]}](${origin}${services[id].es}) ([English](${origin}${services[id].en})): ${ui.en[`svc.${id}.description`]}`).join("\n")}

## Guides

${guideIds.map((id) => `- [${ui.en[`guide.${id}.h1`]}](${origin}${guides[id].es}) ([English](${origin}${guides[id].en})): ${ui.en[`guide.${id}.description`]}`).join("\n")}

The Spanish pages are the main site; every link above has its English page.
`
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}

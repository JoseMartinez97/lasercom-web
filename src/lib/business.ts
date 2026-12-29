// Name, address and phone, in one place: the footer, the contact page, the
// structured data and the quote builder all read them from here, so they never
// disagree (Google compares them with the Business Profile)
export const business = {
  name: "Lasercom",
  legalName: "Vicente José Codosero García",
  founded: 2007,
  phone: "+34626370506",
  phoneDisplay: "626 37 05 06",
  landline: "+34961849017",
  landlineDisplay: "96 184 90 17",
  whatsapp: "34626370506",
  email: "lasercom@lasercom.es",
  street: "Polígono Industrial El Oliveral, calle L, nave 41",
  postalCode: "46394",
  locality: "Riba-roja de Túria",
  region: "Valencia",
  country: "ES",
  // Pins and listings (Google Business Profile, Bing Places and Europages)
  geo: { latitude: 39.4755102, longitude: -0.5303971 },
  mapsUrl: "https://www.google.com/maps?cid=12242357149241341378",
  bingMapsUrl: "https://www.bing.com/maps?ss=ypid.YNED74B8DCA896F9B",
  europagesUrl: "https://www.europages.es/es/company/lasercom-30000160",
  reviewUrl: "https://g.page/r/CcJ1_uX2luWpEBM/review",
  // As published on the Business Profile
  hours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "13:30",
    },
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "16:00",
      closes: "18:30",
    },
    { days: ["Friday"], opens: "09:00", closes: "13:30" },
  ],
  // National, Comunitat Valenciana and Riba-roja de Túria bank holidays
  // (YYYY-MM-DD). Keep in sync with Google Business Profile special hours
  holidays: [
    // 2026
    "2026-01-01",
    "2026-01-06",
    "2026-03-19",
    "2026-04-03",
    "2026-04-06",
    "2026-05-01",
    "2026-06-24",
    "2026-08-15",
    "2026-09-14",
    "2026-10-09",
    "2026-10-12",
    "2026-12-08",
    "2026-12-25",
    // 2027
    "2027-01-01",
    "2027-01-06",
    "2027-03-19",
    "2027-03-26",
    "2027-03-29",
    "2027-05-01",
    "2027-06-24",
    "2027-08-15",
    "2027-09-14",
    "2027-10-09",
    "2027-10-12",
    "2027-11-01",
    "2027-12-06",
    "2027-12-08",
    "2027-12-25",
  ],
  rating: { value: 4.6, count: 7 },
  // Towns the workshop serves, for the structured data
  areaServed: [
    "Valencia",
    "Riba-roja de Túria",
    "Paterna",
    "Manises",
    "L'Eliana",
    "Llíria",
    "Quart de Poblet",
    "Aldaia",
    "Mislata",
    "Burjassot",
  ],
} as const

export const telHref = `tel:${business.phone}`
export const mailHref = (subject?: string) =>
  `mailto:${business.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`
export const whatsappHref = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${business.geo.latitude},${business.geo.longitude}`

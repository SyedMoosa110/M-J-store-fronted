export const SITE_CONFIG = {
  brandName: "M&J Store",
  tagline: "Audio, Optics & Workstations — Dispatched from Karachi",
  city: "Karachi",
  address: "Showroom 14, Clifton Block 4, Karachi, Pakistan",
  warehouseLine: "Karachi warehouse · 2–5 day nationwide delivery · Official warranty",
  phoneDisplay: "+92 300 842 9910",
  whatsappNumber: "923008429910",
  supportEmail: "support@mjstore.pk",
  warrantyEmail: "warranty@mjstore.pk",
  operatingHours: "Mon–Sat, 10:00–22:00 PKT",
  cutoffNote: "Same-day Karachi dispatch before 17:00 PKT",
} as const;

export function getWhatsAppOrderUrl(customMessage?: string): string {
  const defaultMsg =
    "Assalam-o-Alaikum M&J Store! I would like to place an order or check stock availability.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

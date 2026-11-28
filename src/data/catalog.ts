// @spec docs/09-modelo-de-datos/entidades/Producto.md
// @spec docs/06-requisitos-funcionales/catalogo/RF-CAT-001.md
// @spec docs/06-requisitos-funcionales/catalogo/RF-CAT-004.md

export type Discipline = "road" | "mtb" | "triathlon";
export type FinishOption = "matte" | "gloss";
export type Locale = "es" | "en";

export interface SaddleVariant {
  sku: string;
  finish: FinishOption;
  colorEs: string;
  colorEn: string;
  surchargeCents: number;
}

export interface SaddleModel {
  slug: string;
  name: string;
  subtitleEs: string;
  subtitleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  weightGrams: number;
  weightDisplay: string;
  widthMm: number;
  lengthMm: number | null;
  lengthDisplayEs: string;
  lengthDisplayEn: string;
  prostaticCutout: boolean;
  prostaticLabelEs: string;
  prostaticLabelEn: string;
  disciplines: Discipline[];
  disciplinesLabelEs: string;
  disciplinesLabelEn: string;
  railsMm: string;
  riderWeightLimitKg: number;
  maxTorqueNm: number;
  priceCents: number;
  originalPriceCents?: number;
  isFromPrice?: boolean;
  onSale: boolean;
  siblingSlug?: string;
  siblingLabelEs?: string;
  siblingLabelEn?: string;
  image: string;
  variants: SaddleVariant[];
}

const STANDARD_VARIANTS = (baseSku: string): SaddleVariant[] => [
  {
    sku: `${baseSku}-MAT-UD`,
    finish: "matte",
    colorEs: "Carbono Visto",
    colorEn: "Raw Carbon",
    surchargeCents: 0,
  },
  {
    sku: `${baseSku}-GLO-UD`,
    finish: "gloss",
    colorEs: "Carbono Visto",
    colorEn: "Raw Carbon",
    surchargeCents: 0,
  },
  {
    sku: `${baseSku}-MAT-COL`,
    finish: "matte",
    colorEs: "Color de Serie",
    colorEn: "Standard Color",
    surchargeCents: 0,
  },
  {
    sku: `${baseSku}-GLO-COL`,
    finish: "gloss",
    colorEs: "Color de Serie",
    colorEn: "Standard Color",
    surchargeCents: 0,
  },
];

export const SADDLE_CATALOG: SaddleModel[] = [
  {
    slug: "alien",
    name: "Saevid Alien",
    subtitleEs: "Polivalente con canal antiprostático (143 × 270 mm)",
    subtitleEn:
      "All-round carbon saddle with central relief cutout (143 × 270 mm)",
    descriptionEs:
      "Nuestro modelo insignia polivalente para Carretera, MTB XC y Triatlón. Carcasa 100 % fibra de carbono curada en autoclave con apertura central antiprostática y flexión controlada bajo los isquiones.",
    descriptionEn:
      "Our flagship all-round carbon saddle for Road, MTB XC and Triathlon. Autoclave-cured full carbon shell featuring a central relief cutout and tuned sit-bone flex.",
    weightGrams: 76,
    weightDisplay: "76–79 g",
    widthMm: 143,
    lengthMm: 270,
    lengthDisplayEs: "270 mm",
    lengthDisplayEn: "270 mm",
    prostaticCutout: true,
    prostaticLabelEs: "Sí (Apertura central)",
    prostaticLabelEn: "Yes (Central cutout)",
    disciplines: ["road", "mtb", "triathlon"],
    disciplinesLabelEs: "Carretera, MTB y Triatlón",
    disciplinesLabelEn: "Road, MTB & Triathlon",
    railsMm: "7 × 8,5 mm",
    riderWeightLimitKg: 95, // Hipótesis PA-002 parametrizable
    maxTorqueNm: 5, // Hipótesis PA-002 parametrizable
    priceCents: 18900,
    onSale: false,
    siblingSlug: "alien-corto",
    siblingLabelEs: "Alien Corto (Short-Fit)",
    siblingLabelEn: "Alien Short",
    image: "/images/saddle-alien-cutout.png",
    variants: STANDARD_VARIANTS("ALIEN"),
  },
  {
    slug: "alien-corto",
    name: "Saevid Alien Corto",
    subtitleEs: "Geometría compacta Short-Fit con canal antiprostático",
    subtitleEn: "Compact Short-Fit geometry with central relief cutout",
    descriptionEs:
      "Versión de nariz corta de la familia Alien diseñada para posiciones agresivas en carretera, MTB XC y gravel. Mantiene la apertura central antiprostática y el ancho de apoyo de 143 mm.",
    descriptionEn:
      "Short-nose iteration of the Alien platform engineered for aggressive road, MTB XC and gravel positions. Retains the central relief channel and 143 mm support width.",
    weightGrams: 76,
    weightDisplay: "~76 g",
    widthMm: 143,
    lengthMm: 245, // Hipótesis PA-003 parametrizable
    lengthDisplayEs: "Corto (Short-Fit)",
    lengthDisplayEn: "Short-Fit",
    prostaticCutout: true,
    prostaticLabelEs: "Sí (Apertura central)",
    prostaticLabelEn: "Yes (Central cutout)",
    disciplines: ["road", "mtb", "triathlon"],
    disciplinesLabelEs: "Carretera, MTB y Gravel",
    disciplinesLabelEn: "Road, MTB & Gravel",
    railsMm: "7 × 8,5 mm",
    riderWeightLimitKg: 95,
    maxTorqueNm: 5,
    priceCents: 17080,
    originalPriceCents: 18900,
    onSale: true,
    siblingSlug: "alien",
    siblingLabelEs: "Alien Estándar (270 mm)",
    siblingLabelEn: "Alien Standard (270 mm)",
    image: "/images/saddle-alien-cutout.png",
    variants: STANDARD_VARIANTS("ALIENC"),
  },
  {
    slug: "s1-2",
    name: "Saevid S1.2",
    subtitleEs: "Perfil clásico minimalista de 127 mm",
    subtitleEn: "Classic minimalist 127 mm carbon profile",
    descriptionEs:
      "El diseño clásico ultraligero de Saevid con carcasa continua sin apertura central, ideal para ciclistas con isquiones estrechos que buscan máxima libertad de pedaleo en carretera y montaña.",
    descriptionEn:
      "Saevid's signature minimalist full-carbon shell without a central cutout, tailored for narrower sit bones and unrestricted inner-thigh clearance on road and MTB.",
    weightGrams: 80,
    weightDisplay: "~80 g",
    widthMm: 127,
    lengthMm: 267,
    lengthDisplayEs: "267 mm",
    lengthDisplayEn: "267 mm",
    prostaticCutout: false,
    prostaticLabelEs: "No (Carcasa continua)",
    prostaticLabelEn: "No (Closed shell)",
    disciplines: ["road", "mtb"],
    disciplinesLabelEs: "Carretera y MTB",
    disciplinesLabelEn: "Road & MTB",
    railsMm: "7 × 8,5 mm",
    riderWeightLimitKg: 95,
    maxTorqueNm: 5,
    priceCents: 15900,
    isFromPrice: true,
    onSale: false,
    siblingSlug: "s1-2-ancho",
    siblingLabelEs: "S1.2 Ancho (143 mm)",
    siblingLabelEn: "S1.2 Wide (143 mm)",
    image: "/images/saddle-alien-cutout.png",
    variants: STANDARD_VARIANTS("S12"),
  },
  {
    slug: "s1-2-ancho",
    name: "Saevid S1.2 Ancho",
    subtitleEs: "Plataforma amplia de 143 mm sin apertura central",
    subtitleEn: "Wide 143 mm closed-shell carbon platform",
    descriptionEs:
      "Misma filosofía artesanal que el S1.2 con una plataforma ensanchada a 143 mm para ciclistas que requieren mayor superficie de apoyo isquiático en rutas de gran fondo o XC.",
    descriptionEn:
      "Shares the artisanal layup of the S1.2 with a widened 143 mm rear platform for riders seeking broader sit-bone support on endurance or XC rides.",
    weightGrams: 82,
    weightDisplay: "78–88 g",
    widthMm: 143,
    lengthMm: 267,
    lengthDisplayEs: "267 mm",
    lengthDisplayEn: "267 mm",
    prostaticCutout: false,
    prostaticLabelEs: "No (Carcasa continua)",
    prostaticLabelEn: "No (Closed shell)",
    disciplines: ["road", "mtb"],
    disciplinesLabelEs: "Carretera y MTB",
    disciplinesLabelEn: "Road & MTB",
    railsMm: "7 × 8,5 mm",
    riderWeightLimitKg: 95,
    maxTorqueNm: 5,
    priceCents: 15900,
    isFromPrice: true,
    onSale: false,
    siblingSlug: "s1-2",
    siblingLabelEs: "S1.2 Estándar (127 mm)",
    siblingLabelEn: "S1.2 Standard (127 mm)",
    image: "/images/saddle-alien-cutout.png",
    variants: STANDARD_VARIANTS("S12W"),
  },
  {
    slug: "s2",
    name: "Saevid S2",
    subtitleEs: "Ergonomía evolucionada con canal rebajado (127 mm)",
    subtitleEn: "Evolved ergonomics with pressure-relief contour (127 mm)",
    descriptionEs:
      "Equilibrio entre ligereza y confort para carretera y MTB, combinando un ancho ágil de 127 mm con un canal longitudinal rebajado sin perforación completa.",
    descriptionEn:
      "Balanced weight and comfort for road and MTB, pairing an agile 127 mm width with a recessed central contour for soft-tissue relief without an open cutout.",
    weightGrams: 78,
    weightDisplay: "78–80 g",
    widthMm: 127,
    lengthMm: 267, // Hipótesis PA-003 parametrizable
    lengthDisplayEs: "~267 mm",
    lengthDisplayEn: "~267 mm",
    prostaticCutout: false,
    prostaticLabelEs: "Canal rebajado (cerrado)",
    prostaticLabelEn: "Recessed relief channel",
    disciplines: ["road", "mtb"],
    disciplinesLabelEs: "Carretera y MTB",
    disciplinesLabelEn: "Road & MTB",
    railsMm: "7 × 8,5 mm",
    riderWeightLimitKg: 95,
    maxTorqueNm: 5,
    priceCents: 15900,
    isFromPrice: true,
    onSale: false,
    siblingSlug: "s1-2",
    siblingLabelEs: "S1.2 (127 mm)",
    siblingLabelEn: "S1.2 (127 mm)",
    image: "/images/saddle-alien-cutout.png",
    variants: STANDARD_VARIANTS("S2"),
  },
  {
    slug: "delta",
    name: "Saevid Delta",
    subtitleEs: "60 gramos · 240 × 140 mm (UCI) para Carretera y Crono",
    subtitleEn: "60 grams · 240 × 140 mm (UCI) for Road & Time Trial",
    descriptionEs:
      "Ultraligero de 60 gramos con longitud mínima reglamentaria UCI de 240 mm y 140 mm de ancho. Laminado específico para alta flexión en isquiones en carretera, contrarreloj y triatlón.",
    descriptionEn:
      "60-gram featherweight saddle built to the 240 mm UCI minimum length and 140 mm width, engineered for controlled sit-bone flex on road, TT and triathlon.",
    weightGrams: 60,
    weightDisplay: "60 g",
    widthMm: 140,
    lengthMm: 240,
    lengthDisplayEs: "240 mm (UCI)",
    lengthDisplayEn: "240 mm (UCI)",
    prostaticCutout: false,
    prostaticLabelEs: "No (Flexión central)",
    prostaticLabelEn: "No (Central flex)",
    disciplines: ["road", "triathlon"],
    disciplinesLabelEs: "Exclusivo Carretera / CRI / Triatlón",
    disciplinesLabelEn: "Road / TT / Triathlon Only",
    railsMm: "7 × 8,5 mm",
    riderWeightLimitKg: 85, // Hipótesis PA-002 parametrizable
    maxTorqueNm: 5,
    priceCents: 19080,
    originalPriceCents: 21200,
    onSale: true,
    siblingSlug: "scr",
    siblingLabelEs: "SCR (60 g · 127 mm)",
    siblingLabelEn: "SCR (60 g · 127 mm)",
    image: "/images/saddle-alien-cutout.png",
    variants: STANDARD_VARIANTS("DELTA"),
  },
  {
    slug: "scr",
    name: "Saevid SCR",
    subtitleEs: "60–62 gramos · 240 × 127 mm (UCI) Carretera Pura",
    subtitleEn: "60–62 grams · 240 × 127 mm (UCI) Pure Road & TT",
    descriptionEs:
      "El sillín más estrecho y minimalista de la gama de 60 g (127 × 240 mm). Incorpora filamentos internos de carbono unidireccional para soportar altas tensiones mecánicas con peso récord.",
    descriptionEn:
      "Our narrowest 60 g competition saddle (127 × 240 mm), reinforced internally with unidirectional carbon filaments for high mechanical load at record weight.",
    weightGrams: 61,
    weightDisplay: "60–62 g",
    widthMm: 127,
    lengthMm: 240,
    lengthDisplayEs: "240 mm (UCI)",
    lengthDisplayEn: "240 mm (UCI)",
    prostaticCutout: false,
    prostaticLabelEs: "No (Carcasa continua)",
    prostaticLabelEn: "No (Closed shell)",
    disciplines: ["road", "triathlon"],
    disciplinesLabelEs: "Exclusivo Carretera / CRI",
    disciplinesLabelEn: "Road & TT Only",
    railsMm: "7 × 8,5 mm",
    riderWeightLimitKg: 85,
    maxTorqueNm: 5,
    priceCents: 19500,
    onSale: false,
    siblingSlug: "delta",
    siblingLabelEs: "Delta (60 g · 140 mm)",
    siblingLabelEn: "Delta (60 g · 140 mm)",
    image: "/images/saddle-alien-cutout.png",
    variants: STANDARD_VARIANTS("SCR"),
  },
];

export function formatEuro(cents: number, locale: Locale = "es"): string {
  const value = (cents / 100).toFixed(2);
  return locale === "es" ? `${value.replace(".", ",")} €` : `€${value}`;
}

export function getSaddleBySlug(slug: string): SaddleModel | undefined {
  return SADDLE_CATALOG.find((item) => item.slug === slug);
}

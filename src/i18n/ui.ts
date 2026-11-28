// @spec docs/06-requisitos-funcionales/catalogo/RF-CAT-005.md
import type { Locale } from "../data/catalog";

export const SAEVID_CONTACT = {
  brand: "SAEVID",
  address:
    "Camino de la Escuela, 8, Nave 19B, 33390 Gijón, Principado de Asturias, España",
  phone: "+34 622 811 636",
  email: "info@saevid.com",
  demoSiteUrl: "https://saevid.ikerguerra.es",
} as const;

export const UI_COPY: Record<
  Locale,
  {
    skipToContent: string;
    navAria: string;
    legalNavAria: string;
    nav: {
      saddles: string;
      roadMtb: string;
      aero60g: string;
      comparator: string;
      custom: string;
      workshop: string;
    };
    header: {
      searchPlaceholder: string;
      cartLabel: string;
      switchLangLabel: string;
    };
    footer: {
      tagline: string;
      modelsTitle: string;
      engineeringTitle: string;
      legalTitle: string;
      links: {
        privacy: string;
        cookies: string;
        legalNotice: string;
        terms: string;
        warranty: string;
        custom: string;
        comparator: string;
        compatibility: string;
      };
      rights: string;
      demoBadge: string;
    };
    cookies: {
      bannerTitle: string;
      bannerText: string;
      acceptAll: string;
      rejectOptional: string;
      moreInfo: string;
    };
  }
> = {
  es: {
    skipToContent: "Saltar al contenido",
    navAria: "Navegación principal",
    legalNavAria: "Información legal",
    nav: {
      saddles: "Catálogo 7 Modelos",
      roadMtb: "Carretera & MTB",
      aero60g: "Crono & Triatlón (60g)",
      comparator: "Comparador & Finder",
      custom: "Saevid Custom Studio",
      workshop: "Taller Gijón",
    },
    header: {
      searchPlaceholder: "Buscar modelo (Alien, Delta, S1.2...)",
      cartLabel: "Abrir carrito",
      switchLangLabel: "Switch to English",
    },
    footer: {
      tagline:
        "Fabricantes artesanales en Gijón de sillines ultraligeros 100 % fibra de carbono curados en autoclave.",
      modelsTitle: "Modelos (60–80 g)",
      engineeringTitle: "Ingeniería & Ayuda",
      legalTitle: "Información Legal (ES / UE)",
      links: {
        privacy: "Política de Privacidad",
        cookies: "Política de Cookies",
        legalNotice: "Aviso Legal",
        terms: "Condiciones de Venta",
        warranty: "Prueba de 20 Días y Garantía",
        custom: "Saevid Custom Studio",
        comparator: "Comparador y buscador de sillín",
        compatibility: "Compatibilidad Raíles 7×8,5 mm",
      },
      rights: "Todos los derechos reservados.",
      demoBadge:
        "Propuesta Demostrativa · Pago Sandbox · RedSys / Bizum / PayPal",
    },
    cookies: {
      bannerTitle: "Preferencias de privacidad y cookies",
      bannerText:
        "Utilizamos cookies técnicas estrictamente necesarias para el carrito y checkout. La analítica opcional permanece bloqueada hasta tu aceptación expresa.",
      acceptAll: "Aceptar todas",
      rejectOptional: "Rechazar no esenciales",
      moreInfo: "Política de cookies",
    },
  },
  en: {
    skipToContent: "Skip to content",
    navAria: "Main navigation",
    legalNavAria: "Legal information",
    nav: {
      saddles: "7-Model Catalog",
      roadMtb: "Road & MTB",
      aero60g: "TT & Triathlon (60g)",
      comparator: "Comparator & Finder",
      custom: "Saevid Custom Studio",
      workshop: "Gijón Workshop",
    },
    header: {
      searchPlaceholder: "Search saddle (Alien, Delta, S1.2...)",
      cartLabel: "Open cart",
      switchLangLabel: "Cambiar a Español",
    },
    footer: {
      tagline:
        "Handcrafted in Gijón, Spain. Autoclave-cured 100% carbon fiber ultralight bicycle saddles from 60 to 80 grams.",
      modelsTitle: "Models (60–80 g)",
      engineeringTitle: "Engineering & Help",
      legalTitle: "Legal Information (ES / EU)",
      links: {
        privacy: "Privacy Policy",
        cookies: "Cookie Policy",
        legalNotice: "Legal Notice",
        terms: "Terms of Sale",
        warranty: "20-Day Trial & Warranty",
        custom: "Saevid Custom Studio",
        comparator: "Comparator & Saddle Finder",
        compatibility: "7×8.5 mm Rail Compatibility",
      },
      rights: "All rights reserved.",
      demoBadge: "Demo Proposal · Sandbox Checkout · Card / Bizum / PayPal",
    },
    cookies: {
      bannerTitle: "Privacy & cookie preferences",
      bannerText:
        "We use strictly necessary technical storage for cart and checkout. Optional analytics remain blocked until you give explicit consent.",
      acceptAll: "Accept all",
      rejectOptional: "Reject non-essential",
      moreInfo: "Cookie policy",
    },
  },
};

export function getCatalogBasePath(locale: Locale): string {
  return locale === "es" ? "/es/sillines" : "/en/saddles";
}

export function getSaddleUrl(slug: string, locale: Locale): string {
  return `${getCatalogBasePath(locale)}/${slug}`;
}

export function getCustomStudioUrl(
  locale: Locale,
  params?: { modelo?: string; acabado?: string },
): string {
  const base = locale === "es" ? "/es/personalizacion" : "/en/custom-studio";
  if (!params?.modelo && !params?.acabado) return base;
  const search = new URLSearchParams();
  if (params.modelo) search.set("modelo", params.modelo);
  if (params.acabado) search.set("acabado", params.acabado);
  return `${base}?${search.toString()}`;
}

export function getRoutePrefix(locale: Locale): string {
  return locale === "es" ? "/es" : "/en";
}

export function translatePath(
  currentPath: string,
  targetLocale: Locale,
): string {
  const clean = currentPath.replace(/\/+$/, "") || "/";
  const pairs: Array<[string, string]> = [
    ["/es/sillines", "/en/saddles"],
    ["/es/personalizacion", "/en/custom-studio"],
    ["/es/guia-compatibilidad", "/en/compatibility-guide"],
    ["/es/garantia", "/en/warranty"],
    ["/es/fabricacion-asturias", "/en/handcrafted-spain"],
    ["/es/carrito", "/en/cart"],
    ["/es/checkout", "/en/checkout"],
    ["/es", "/en"],
  ];

  for (const [esPath, enPath] of pairs) {
    if (clean === esPath || clean === enPath) {
      return targetLocale === "es" ? esPath : enPath;
    }
    if (clean.startsWith(`${esPath}/`)) {
      return targetLocale === "es" ? clean : clean.replace(esPath, enPath);
    }
    if (clean.startsWith(`${enPath}/`)) {
      return targetLocale === "en" ? clean : clean.replace(enPath, esPath);
    }
  }

  return targetLocale === "es" ? "/es" : "/en";
}

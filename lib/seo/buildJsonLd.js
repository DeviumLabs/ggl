export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GGL Móveis de Aço",
    url: "https://www.gglmoveis.com.br",
    logo: "https://www.gglmoveis.com.br/logo.png",
    description: "Fabricante de móveis de aço para ambientes corporativos, industriais e institucionais. Qualidade, durabilidade e acabamento superior.",
    email: "ggl@gglmoveis.com.br",
    address: {
      "@type": "PostalAddress",
      streetAddress: "R. Dr. Eugênio José Bocchi, 645 - Boa Vista",
      addressLocality: "Ponta Grossa",
      addressRegion: "PR",
      postalCode: "84070-430",
      addressCountry: "BR"
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+55-42-3025-2200",
      contactType: "customer service",
      areaServed: "BR",
      availableLanguage: "Portuguese"
    },
    sameAs: ["https://www.instagram.com/gglmoveisdeaco/"]
  };
}

export function itemListJsonLd({ name, items }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      url: it.url
    }))
  };
}

export function videoListJsonLd({ name, items }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((v, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "VideoObject",
        name: v.name,
        description: v.description || `Vídeo institucional da GGL Móveis de Aço: ${v.name}.`,
        thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
        contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
        ...(v.uploadDate ? { uploadDate: v.uploadDate } : {}),
        ...(v.duration ? { duration: v.duration } : {}),
        publisher: { "@type": "Organization", name: "GGL Móveis de Aço" }
      }
    }))
  };
}

export function breadcrumbJsonLd({ items }) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: (items || []).map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: it.url
    }))
  };
}

export function productJsonLd({ name, description, images, sku, url, categoryName, models }) {
  const payload = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: images,
    sku,
    material: "Aço",
    brand: { "@type": "Brand", name: "GGL Móveis de Aço" },
    manufacturer: { "@type": "Organization", name: "GGL Móveis de Aço", url: "https://www.gglmoveis.com.br" },
    url
  };
  if (categoryName) payload.category = categoryName;
  if (Array.isArray(models) && models.length > 1) {
    payload.model = models;
  }
  return payload;
}

import { site, soluciones } from "@/lib/site";

// Datos estructurados (schema.org) para Google: organización, negocio local y sitio web.
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.png`,
        slogan: site.tagline,
        email: site.email,
        telephone: site.phone.replace(/\s/g, ""),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: site.phone.replace(/\s/g, ""),
            email: site.email,
            contactType: "sales",
            areaServed: "EC",
            availableLanguage: ["es", "en"],
          },
        ],
        sameAs: [site.whatsapp],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#business`,
        name: site.name,
        description: site.description,
        url: site.url,
        image: `${site.url}/og.png`,
        email: site.email,
        telephone: site.phone.replace(/\s/g, ""),
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressRegion: site.region,
          addressCountry: site.country,
        },
        areaServed: [{ "@type": "Country", name: site.countryName }],
        parentOrganization: { "@id": `${site.url}/#organization` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Soluciones de software a la medida",
          itemListElement: soluciones.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.text, provider: { "@id": `${site.url}/#organization` } },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "es-EC",
        publisher: { "@id": `${site.url}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}/#webpage`,
        url: site.url,
        name: site.title,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#organization` },
        inLanguage: "es-EC",
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

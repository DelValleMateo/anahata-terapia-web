export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://anahataterapia.com.ar/#business",
        name: "Anahata Terapia",
        alternateName: "Anahata Terapia Holística",
        description:
          "Terapias holísticas online y presenciales en Gualeguaychú, Entre Ríos. Reiki, Flores de Bach, Radiestesia, Domoterapia, Péndulo Hebreo y Tameana. Diagnóstico energético personalizado para personas, mascotas y espacios.",
        url: "https://anahataterapia.com.ar",
        telephone: "+5493446400072",
        email: "anahataterapia@gmail.com",
        founder: {
          "@type": "Person",
          name: "Beatriz Timone",
          jobTitle: "Terapeuta Holística",
          sameAs: ["https://instagram.com/anahataterapia_"],
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Gualeguaychú",
          addressRegion: "Entre Ríos",
          addressCountry: "AR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -33.0136,
          longitude: -58.5139,
        },
        areaServed: [
          {
            "@type": "Country",
            name: "Argentina",
          },
          {
            "@type": "City",
            name: "Gualeguaychú",
          },
        ],
        serviceType: [
          "Reiki",
          "Flores de Bach",
          "Radiestesia",
          "Domoterapia",
          "Péndulo Hebreo",
          "Tameana",
          "Terapias Holísticas",
          "Sanación Energética",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Terapias Holísticas",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Reiki",
                description:
                  "El Reiki trabaja con la energía del universo para liberar bloqueos que se acumulan en el cuerpo. Alivia dolor, angustia y cansancio profundo.",
                provider: { "@type": "LocalBusiness", name: "Anahata Terapia" },
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Flores de Bach",
                description:
                  "38 esencias florales que trabajan sobre estados emocionales. Combinación completamente personalizada según lo que estás viviendo.",
                provider: { "@type": "LocalBusiness", name: "Anahata Terapia" },
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Radiestesia",
                description:
                  "Técnica para detectar energías y campos sutiles. Usada como herramienta de diagnóstico para identificar desequilibrios no visibles.",
                provider: { "@type": "LocalBusiness", name: "Anahata Terapia" },
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Domoterapia",
                description:
                  "Trabajo energético del ambiente para detectar y limpiar desequilibrios en el hogar o lugar de trabajo.",
                provider: { "@type": "LocalBusiness", name: "Anahata Terapia" },
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Péndulo Hebreo",
                description:
                  "Herramienta de limpieza energética profunda que detecta desequilibrios en el cuerpo físico, emocional o espiritual.",
                provider: { "@type": "LocalBusiness", name: "Anahata Terapia" },
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Tameana",
                description:
                  "Terapia vibracional de sanación energética con geometría sagrada y cristales. Actúa en los planos físico, emocional y espiritual.",
                provider: { "@type": "LocalBusiness", name: "Anahata Terapia" },
              },
            },
          ],
        },
        sameAs: ["https://instagram.com/anahataterapia_"],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+5493446400072",
          contactType: "customer service",
          contactOption: "TollFree",
          availableLanguage: "Spanish",
        },
        knowsAbout: [
          "Reiki",
          "Flores de Bach",
          "Terapias Holísticas",
          "Sanación Energética",
          "Radiestesia",
          "Domoterapia",
          "Péndulo Hebreo",
          "Tameana",
          "Medicina Alternativa",
          "Bienestar Holístico",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://anahataterapia.com.ar/#website",
        url: "https://anahataterapia.com.ar",
        name: "Anahata Terapia",
        description:
          "Terapias holísticas online en Gualeguaychú — Reiki, Flores de Bach, Radiestesia y más.",
        publisher: {
          "@id": "https://anahataterapia.com.ar/#business",
        },
        inLanguage: "es-AR",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

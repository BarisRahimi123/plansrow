// JSON-LD Schema Generators for SEO

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://plansrow.com/#organization',
    name: 'Plansrow',
    url: 'https://plansrow.com',
    logo: {
      '@type': 'ImageObject',
      url: 'https://plansrow.com/logo.png',
      width: 512,
      height: 512,
    },
    description: 'Professional 3D laser scanning, BIM modeling, and as-built documentation services for the AEC industry.',
    telephone: '+1-877-812-2117',
    email: 'info@plansrow.com',
    foundingDate: '2009',
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      minValue: 30,
      maxValue: 50,
    },
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    sameAs: [
      'https://www.linkedin.com/company/plansrow',
      'https://www.facebook.com/profile.php?id=100084769961732',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-877-812-2117',
      contactType: 'sales',
      availableLanguage: 'English',
      areaServed: 'US',
    },
  }
}

export function generateLocalBusinessSchema(location: {
  name: string
  city: string
  state: string
  stateCode: string
  latitude: number
  longitude: number
  phone?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `https://plansrow.com/locations/${location.city.toLowerCase().replace(/\s+/g, '-')}/#business`,
    name: `Plansrow - ${location.city}`,
    description: `Professional 3D laser scanning and BIM services in ${location.city}, ${location.stateCode}. As-built documentation, point cloud capture, and Revit modeling.`,
    url: `https://plansrow.com/locations/${location.city.toLowerCase().replace(/\s+/g, '-')}`,
    telephone: location.phone || '+1-877-812-2117',
    address: {
      '@type': 'PostalAddress',
      addressLocality: location.city,
      addressRegion: location.stateCode,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: location.latitude,
      longitude: location.longitude,
    },
    areaServed: {
      '@type': 'State',
      name: location.state,
    },
    priceRange: '$$',
    openingHours: 'Mo-Fr 08:00-18:00',
    parentOrganization: {
      '@id': 'https://plansrow.com/#organization',
    },
  }
}

export function generateServiceSchema(service: {
  name: string
  description: string
  slug: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://plansrow.com/services/${service.slug}/#service`,
    name: service.name,
    description: service.description,
    url: `https://plansrow.com/services/${service.slug}`,
    provider: {
      '@id': 'https://plansrow.com/#organization',
    },
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    serviceType: service.name,
  }
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function generateWebPageSchema(page: {
  title: string
  description: string
  url: string
  datePublished?: string
  dateModified?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${page.url}/#webpage`,
    url: page.url,
    name: page.title,
    description: page.description,
    isPartOf: {
      '@id': 'https://plansrow.com/#website',
    },
    about: {
      '@id': 'https://plansrow.com/#organization',
    },
    datePublished: page.datePublished,
    dateModified: page.dateModified,
  }
}

export function generateArticleSchema(article: {
  title: string
  description: string
  url: string
  image: string
  datePublished: string
  dateModified: string
  author: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${article.url}/#article`,
    headline: article.title,
    description: article.description,
    url: article.url,
    image: article.image,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@id': 'https://plansrow.com/#organization',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': article.url,
    },
  }
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://plansrow.com/#website',
    url: 'https://plansrow.com',
    name: 'Plansrow',
    description: 'Professional 3D laser scanning, BIM modeling, and as-built documentation services.',
    publisher: {
      '@id': 'https://plansrow.com/#organization',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://plansrow.com/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function generateOfferCatalogSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Plansrow Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: '3D Laser Scanning',
          description: 'High-precision LiDAR scanning for existing conditions documentation with 2-4mm accuracy.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'BIM Modeling',
          description: 'Scan to BIM conversion creating LOD 200-400 Revit models from point cloud data.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'As-Built Documentation',
          description: 'Creation of accurate 2D CAD drawings and floor plans from 3D scan data.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Drafting Support',
          description: '24-hour delivery on precision CAD & Revit production and documentation.',
        },
      },
    ],
  }
}

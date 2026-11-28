export const BRAND_DOMAIN = 'https://www.peoplekit.work'
export const BRAND_NAME = 'PeopleKit'

export function breadcrumbSchema(items: { name: string; url: string }[]) {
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

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND_NAME,
    url: BRAND_DOMAIN,
    logo: `${BRAND_DOMAIN}/logo.svg`,
    description:
      'Free HR calculators, employee payroll tools, tax and PF calculators, leave trackers, and workplace resources for modern teams.',
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BRAND_NAME,
    url: BRAND_DOMAIN,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${BRAND_DOMAIN}/hr-tools?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }
}

export function webApplicationSchema(tool: {
  name: string
  url: string
  description: string
  applicationCategory?: string
  operatingSystem?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    url: tool.url,
    description: tool.description,
    applicationCategory: tool.applicationCategory || 'BusinessApplication',
    operatingSystem: tool.operatingSystem || 'Web',
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  }
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  }
}

export function articleSchema(post: {
  title: string
  excerpt: string
  publishedAt?: string
  dateModified?: string
  url: string
  image?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt || '2026-11-28',
    dateModified: post.dateModified || post.publishedAt || '2026-11-28',
    mainEntityOfPage: post.url,
    image: post.image || `${BRAND_DOMAIN}/og-default.png`,
    author: {
      '@type': 'Organization',
      name: 'PeopleKit Editorial Team',
    },
    publisher: {
      '@type': 'Organization',
      name: BRAND_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${BRAND_DOMAIN}/logo.svg`,
      },
    },
  }
}

export function collectionPageSchema(options: {
  name: string
  description: string
  url: string
  items: { name: string; url: string; description?: string }[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: options.name,
    description: options.description,
    url: options.url,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: options.items.length,
      itemListElement: options.items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: item.url,
        description: item.description,
      })),
    },
  }
}

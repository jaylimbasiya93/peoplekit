import { Helmet } from 'react-helmet-async'
import { BRAND } from '@/config/brand'

export interface SeoHeadProps {
  title: string
  description: string
  path?: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: object | object[]
  locale?: string
  inLanguage?: 'en' | 'en-IN'
}

export function SeoHead({
  title,
  description,
  path = '',
  image = `${BRAND.domain}/og-default.png`,
  type = 'website',
  noindex = false,
  jsonLd,
  locale = 'en_IN',
  inLanguage = 'en-IN',
}: SeoHeadProps) {
  // Normalize path to ensure leading slash if not empty
  const cleanPath = path ? (path.startsWith('/') ? path : `/${path}`).replace(/\/$/, '') : ''
  const canonicalUrl = `${BRAND.domain}${cleanPath || '/'}`

  // Ensure title includes brand if not already present
  const fullTitle = title.includes(BRAND.name)
    ? title
    : `${title} | ${BRAND.name}`

  const robotsValue = noindex
    ? 'noindex,nofollow'
    : 'index,follow,max-image-preview:large,max-snippet:-1'

  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []

  return (
    <Helmet>
      <html lang={inLanguage} />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robotsValue} />
      <meta name="author" content={BRAND.name} />
      <meta name="theme-color" content="#4f46e5" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={BRAND.name} />
      <meta property="og:locale" content={locale} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content={BRAND.social.twitter || '@PeopleKit'} />

      {/* JSON-LD Structured Data */}
      {schemas.map((schema, index) => (
        <script key={`jsonld-head-${index}`} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}

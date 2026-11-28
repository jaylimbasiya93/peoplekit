import React from 'react'
import { Helmet } from 'react-helmet-async'

export function Seo({
  title,
  description,
  path = '',
  ogImage = 'https://www.peoplekit.work/og-default.png',
  type = 'website',
  jsonLd,
  noindex = false,
}) {
  const BRAND_NAME = 'PeopleKit'
  const DOMAIN = 'https://www.peoplekit.work'

  const cleanPath = path ? (path.startsWith('/') ? path : `/${path}`).replace(/\/$/, '') : ''
  const canonicalUrl = `${DOMAIN}${cleanPath || '/'}`

  const fullTitle = title.includes(BRAND_NAME)
    ? title
    : `${title} | ${BRAND_NAME}`

  const robotsContent = noindex
    ? 'noindex,follow'
    : 'index,follow,max-image-preview:large,max-snippet:-1'

  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta name="robots" content={robotsContent} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={BRAND_NAME} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD scripts */}
      {schemas.map((schema, index) => (
        <script key={`jsonld-${index}`} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}

export default Seo

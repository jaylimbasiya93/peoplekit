import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'fs'
import { fileURLToPath, pathToFileURL } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = join(__dirname, '..')
const distDir = join(rootDir, 'dist')
const ssrEntryPath = join(rootDir, 'dist-ssr', 'entry-server.js')

async function prerender() {
  if (!existsSync(ssrEntryPath)) {
    console.error('SSR bundle not found at', ssrEntryPath)
    process.exit(1)
  }

  const { render, getAllPrerenderRoutes } = await import(pathToFileURL(ssrEntryPath).href)
  const template = readFileSync(join(distDir, 'index.html'), 'utf-8')

  const routes = getAllPrerenderRoutes()

  let count = 0
  for (const route of routes) {
    try {
      const { html, meta } = render(route || '/')

      // Build JSON-LD script tags
      const jsonLdScripts = (meta.jsonLd || [])
        .map(
          (schema) =>
            `<script type="application/ld+json">${JSON.stringify(schema)}</script>`
        )
        .join('\n    ')

      const headTags = [
        `<title>${meta.title}</title>`,
        `<meta name="description" content="${meta.description}" />`,
        `<link rel="canonical" href="${meta.canonicalUrl}" />`,
        `<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1" />`,
        `<meta property="og:title" content="${meta.title}" />`,
        `<meta property="og:description" content="${meta.description}" />`,
        `<meta property="og:url" content="${meta.canonicalUrl}" />`,
        `<meta property="og:type" content="${meta.type || 'website'}" />`,
        `<meta property="og:site_name" content="PeopleKit" />`,
        `<meta property="og:locale" content="${meta.locale || 'en_IN'}" />`,
        `<meta property="og:image" content="${meta.image || 'https://www.peoplekit.work/og-default.png'}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${meta.title}" />`,
        `<meta name="twitter:description" content="${meta.description}" />`,
        `<meta name="twitter:image" content="${meta.image || 'https://www.peoplekit.work/og-default.png'}" />`,
        jsonLdScripts,
      ]
        .filter(Boolean)
        .join('\n    ')

      let pageHtml = template
        // Replace html lang
        .replace(/<html lang="[^"]*"/, `<html lang="${meta.inLanguage || 'en-IN'}"`)
        // Inject head tags before </head>
        .replace('</head>', `    ${headTags}\n  </head>`)

      // Clean out any duplicate head elements accidentally rendered into body by SSR
      const cleanBodyHtml = html
        .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
        .replace(/<title>[\s\S]*?<\/title>/g, '')
        .replace(/<meta[^>]*>/g, '')
        .replace(/<link\s+rel="canonical"[^>]*>/g, '')

      pageHtml = pageHtml.replace(
        '<div id="root"></div>',
        `<div id="root">${cleanBodyHtml}</div>`
      )

      // Determine output directory
      const cleanRoute = (route === '/' ? '' : route).replace(/^\//, '')
      const outPath = cleanRoute ? join(distDir, cleanRoute) : distDir
      if (!existsSync(outPath)) {
        mkdirSync(outPath, { recursive: true })
      }
      writeFileSync(join(outPath, 'index.html'), pageHtml, 'utf-8')
      count++
    } catch (err) {
      console.error(`Error prerendering route: ${route}`, err)
    }
  }

  // Cleanup temporary dist-ssr directory
  try {
    rmSync(join(rootDir, 'dist-ssr'), { recursive: true, force: true })
  } catch (e) {
    // Ignore cleanup errors
  }

  console.log(`Successfully statically pre-rendered ${count} pages into initial HTML!`)
}

prerender()

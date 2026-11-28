import { readFileSync, existsSync, readdirSync, statSync } from 'fs'
import { join } from 'path'

const targetRoutes = [
  '/',
  '/tools/hr/joining-date-calculator',
  '/tools/pf-retirement/nps-calculator',
  '/blog/employee-handbook-must-haves',
  '/categories/salary',
]

console.log('=== VERIFYING TARGET ROUTES ===\n')

targetRoutes.forEach((route) => {
  const filePath =
    route === '/'
      ? 'dist/index.html'
      : join('dist', route.replace(/^\//, ''), 'index.html')
  if (!existsSync(filePath)) {
    console.error('MISSING FILE:', filePath)
    return
  }
  const html = readFileSync(filePath, 'utf8')

  const titleMatch = html.match(/<title>(.*?)<\/title>/)
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/)
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/)
  const h1Match = html.match(/<h1[^>]*>(.*?)<\/h1>/s)
  const jsonLdMatches = [
    ...html.matchAll(/<script\s+type="application\/ld\+json">(.*?)<\/script>/gs),
  ]

  const jsonLdTypes = jsonLdMatches.map((m) => {
    try {
      const parsed = JSON.parse(m[1])
      return parsed['@type'] || 'Unknown'
    } catch {
      return 'InvalidJSON'
    }
  })

  console.log(`Route: ${route}`)
  console.log(`File: ${filePath}`)
  console.log(
    `Title (${titleMatch ? titleMatch[1].length : 0} chars): ${
      titleMatch ? titleMatch[1] : 'NOT FOUND'
    }`
  )
  console.log(
    `Description (${descMatch ? descMatch[1].length : 0} chars): ${
      descMatch ? descMatch[1] : 'NOT FOUND'
    }`
  )
  console.log(`Canonical: ${canonicalMatch ? canonicalMatch[1] : 'NOT FOUND'}`)
  console.log(
    `H1: ${h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : 'NOT FOUND'}`
  )
  console.log(`JSON-LD types: ${jsonLdTypes.join(', ')}`)
  console.log('--------------------------------------------------\n')
})

console.log('=== CHECKING ALL DIST HTML FILES FOR CANONICAL ACCURACY ===')
let totalChecked = 0
let errors = 0

function checkDir(dir) {
  for (const f of readdirSync(dir)) {
    const full = join(dir, f)
    if (statSync(full).isDirectory() && f !== 'assets') {
      checkDir(full)
    } else if (f === 'index.html') {
      totalChecked++
      const html = readFileSync(full, 'utf8')
      const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/)
      const isRoot = full === 'dist\\index.html' || full === 'dist/index.html'
      if (!canonicalMatch) {
        console.error('NO CANONICAL FOUND in', full)
        errors++
      } else if (
        !isRoot &&
        (canonicalMatch[1] === 'https://www.peoplekit.work/' ||
          canonicalMatch[1] === 'https://peoplekit.work/')
      ) {
        console.error(
          'WRONG HOMEPAGE CANONICAL in inner page:',
          full,
          '->',
          canonicalMatch[1]
        )
        errors++
      }
    }
  }
}

checkDir('dist')
console.log(`Total HTML files checked: ${totalChecked}`)
console.log(`Canonical errors found: ${errors}`)

console.log('=== VERIFYING DOM CONTENT FOR JOINING DATE CALCULATOR ===')
const jdHtml = readFileSync(
  'dist/tools/hr/joining-date-calculator/index.html',
  'utf8'
)
console.log('Root div contains H1:', jdHtml.includes('<h1'))
console.log(
  'Contains FAQ answer in DOM:',
  jdHtml.includes(
    'Add your notice period to your resignation date to get your last working day'
  )
)
console.log(
  'Contains formula in DOM:',
  jdHtml.includes('Last working day = Resignation date + Notice days')
)
console.log(
  'Contains related calculators in DOM:',
  jdHtml.includes('Notice Period Calculator')
)

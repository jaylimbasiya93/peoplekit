import { Link, useParams } from 'react-router-dom'
import { Seo } from '@/seo/Seo'
import { getCategoryBySlug } from '@/data/categories'
import { getCalculatorsByCategory } from '@/data/calculators'
import { Breadcrumb } from '@/components/common/Breadcrumb'
import { NotFoundPage } from './NotFoundPage'
import { getPageMeta } from '@/seo/pageMeta'
import { breadcrumbSchema, collectionPageSchema } from '@/seo/schema'
import { BRAND } from '@/config/brand'

export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const cat = slug ? getCategoryBySlug(slug) : undefined
  if (!cat) return <NotFoundPage />

  const path = `/categories/${cat.slug}`
  const tools = getCalculatorsByCategory(cat.id)
  const meta = getPageMeta(path)

  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', url: BRAND.domain },
      { name: 'Categories', url: `${BRAND.domain}/categories` },
      { name: cat.name, url: `${BRAND.domain}${path}` },
    ]),
    collectionPageSchema({
      name: `${cat.name} Calculators`,
      description: meta.description,
      url: `${BRAND.domain}${path}`,
      items: tools.map((t) => ({
        name: t.name,
        url: `${BRAND.domain}/tools/${t.category}/${t.slug}`,
        description: t.shortDescription,
      })),
    }),
  ]

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={path}
        jsonLd={jsonLd}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
        <Breadcrumb
          items={[
            { name: 'Categories', path: '/categories' },
            { name: cat.name },
          ]}
        />
        <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
          {meta.h1 || `${cat.name} Calculators`}
        </h1>
        <p className="mt-3 max-w-3xl text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {cat.description} All calculators run 100% locally in your web browser with no signup required. Choose a tool below for instant, transparent calculations.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 list-none p-0">
          {tools.map((c) => (
            <li key={c.slug}>
              <Link
                to={`/tools/${c.category}/${c.slug}`}
                className="block h-full rounded-2xl glass p-5 transition hover:border-primary-300 dark:hover:border-primary-500/40 hover:-translate-y-0.5 hover:shadow-md"
              >
                <h2 className="font-semibold text-slate-900 dark:text-white">{c.name}</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{c.shortDescription}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

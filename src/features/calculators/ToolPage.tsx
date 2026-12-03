import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, Star } from 'lucide-react'
import { getCalculatorBySlug, getRelatedCalculators } from '@/data/calculators'
import { getCategoryById } from '@/data/categories'
import { getBlogPost } from '@/data/blog'
import { CalculatorForm } from './CalculatorForm'
import { Seo } from '@/seo/Seo'
import { Card } from '@/components/ui/Card'
import { AdSlot } from '@/components/ads/AdSlot'
import { BRAND } from '@/config/brand'
import {
  breadcrumbSchema,
  faqSchema,
  webApplicationSchema,
} from '@/seo/schema'
import { useUserStore } from '@/store/userStore'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { Breadcrumb } from '@/components/common/Breadcrumb'
import { ToolContent } from './ToolContent'
import { getToolContent } from './toolContentData'
import { getPageMeta } from '@/seo/pageMeta'

export function ToolPage() {
  const { category, slug } = useParams<{ category: string; slug: string }>()
  const calc = slug ? getCalculatorBySlug(slug) : undefined
  const { favorites, toggleFavorite, trackRecent } = useUserStore()

  useEffect(() => {
    if (slug) trackRecent(slug)
  }, [slug, trackRecent])

  if (!calc || calc.category !== category) {
    return <NotFoundPage />
  }

  const cat = getCategoryById(calc.category)
  const path = `/tools/${calc.category}/${calc.slug}`
  const url = `${BRAND.domain}${path}`
  const related = getRelatedCalculators(calc.slug)
  const isFavorite = favorites.includes(calc.slug)

  // Get registry metadata and content sections
  const meta = getPageMeta(path, calc)
  const content = getToolContent(calc)

  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', url: BRAND.domain },
      { name: cat?.name ?? 'Category', url: `${BRAND.domain}/categories/${calc.category}` },
      { name: content.h1, url },
    ]),
    webApplicationSchema({
      name: content.h1,
      description: meta.description,
      url,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
    }),
    faqSchema(content.faqs),
  ]

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={path}
        jsonLd={jsonLd}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Breadcrumb
              items={[
                { name: 'HR Tools', path: '/hr-tools' },
                { name: cat?.name ?? 'Category', path: `/categories/${calc.category}` },
                { name: content.h1 },
              ]}
            />

            <ToolContent content={content}>
              <Card>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-sm font-medium text-slate-500">Calculator</span>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(calc.slug)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs border font-medium transition ${
                      isFavorite
                        ? 'border-rose-500 bg-rose-50 text-rose-600 dark:border-rose-500/40 dark:bg-rose-950/20 dark:text-rose-400'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:text-slate-300'
                    }`}
                    aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
                    {isFavorite ? 'Saved' : 'Save'}
                  </button>
                </div>
                <div className="pt-4">
                  <CalculatorForm calculator={calc} />
                </div>
              </Card>
            </ToolContent>
          </div>

          <aside className="space-y-6 pt-10">
            <AdSlot key={`sidebar-${path}`} placement="sidebar" />

            <Card glass>
              <h3 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <Star className="h-4 w-4 text-amber-500" />
                Related {cat?.name || 'Calculators'}
              </h3>
              <ul className="mt-3 space-y-2 list-none p-0">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to={`/tools/${r.category}/${r.slug}`}
                      className="text-sm text-primary-600 hover:underline dark:text-primary-400 block py-1"
                    >
                      {r.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>

            {calc.relatedBlogSlugs.length > 0 && (
              <Card glass>
                <h3 className="font-semibold text-slate-900 dark:text-white">Related Guides</h3>
                <ul className="mt-3 space-y-2 list-none p-0">
                  {calc.relatedBlogSlugs.map((bs) => {
                    const post = getBlogPost(bs)
                    if (!post) return null
                    return (
                      <li key={bs}>
                        <Link to={`/blog/${bs}`} className="text-sm hover:text-primary-600 block py-1">
                          {post.title}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </Card>
            )}

            <AdSlot key={`sidebarSecondary-${path}`} placement="sidebarSecondary" />
          </aside>
        </div>
      </div>
    </>
  )
}

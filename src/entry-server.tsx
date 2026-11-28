import { renderToString } from 'react-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { HomePage } from '@/pages/HomePage'
import { HrToolsPage } from '@/pages/HrToolsPage'
import { ToolPage } from '@/features/calculators/ToolPage'
import { CategoriesPage } from '@/pages/CategoriesPage'
import { CategoryDetailPage } from '@/pages/CategoryDetailPage'
import { BlogPage } from '@/pages/BlogPage'
import { BlogPostPage } from '@/pages/BlogPostPage'
import { EmployeeToolsPage, TemplatesPage, ResourcesPage } from '@/pages/DiscoveryPages'
import {
  AboutPage,
  ContactPage,
  PrivacyPage,
  TermsPage,
  DisclaimerPage,
  ChangelogPage,
} from '@/pages/StaticPages'
import { NotFoundPage } from '@/pages/NotFoundPage'

import { ALL_CALCULATORS, getCalculatorBySlug } from '@/data/calculators'
import { CATEGORIES, getCategoryBySlug } from '@/data/categories'
import { BLOG_POSTS, getBlogPost } from '@/data/blog'
import { BRAND } from '@/config/brand'
import {
  articleSchema,
  breadcrumbSchema,
  collectionPageSchema,
  faqSchema,
  organizationSchema,
  webApplicationSchema,
  websiteSchema,
} from '@/seo/schema'
import { getPageMeta } from '@/seo/pageMeta'
import { getToolContent } from '@/features/calculators/toolContentData'

export interface PageMetadata {
  title: string
  description: string
  canonicalUrl: string
  inLanguage: 'en' | 'en-IN'
  locale: string
  image: string
  type: string
  jsonLd: object[]
}

export function getAllPrerenderRoutes(): string[] {
  const routes: string[] = [
    '/',
    '/hr-tools',
    '/categories',
    '/employee-tools',
    '/templates',
    '/resources',
    '/blog',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/disclaimer',
    '/changelog',
  ]

  // Add all category routes
  for (const cat of CATEGORIES) {
    routes.push(`/categories/${cat.slug}`)
  }

  // Add ALL calculators
  for (const calc of ALL_CALCULATORS) {
    routes.push(`/tools/${calc.category}/${calc.slug}`)
  }

  // Add all blog posts
  for (const post of BLOG_POSTS) {
    routes.push(`/blog/${post.slug}`)
  }

  return routes
}

export function getPageMetadata(url: string): PageMetadata {
  const cleanPath = url === '/' ? '' : url.replace(/\/$/, '')
  const canonicalUrl = `${BRAND.domain}${cleanPath || '/'}`

  let inLanguage: 'en' | 'en-IN' = 'en-IN'
  let locale = 'en_IN'
  let image = `${BRAND.domain}/og-default.png`
  let type = 'website'

  // 1. Home Page
  if (url === '/' || url === '') {
    const meta = getPageMeta('/')
    return {
      title: meta.title, // 'PeopleKit – Free HR & Payroll Calculators for India'
      description: meta.description,
      canonicalUrl: `${BRAND.domain}/`,
      inLanguage: 'en-IN',
      locale: 'en_IN',
      image,
      type: 'website',
      jsonLd: [
        organizationSchema(),
        websiteSchema(),
        breadcrumbSchema([{ name: 'Home', url: BRAND.domain }]),
      ],
    }
  }

  // 2. HR Tools Hub
  if (url === '/hr-tools') {
    const meta = getPageMeta('/hr-tools')
    const fullTitle = `${meta.title} | ${BRAND.name}`
    return {
      title: fullTitle,
      description: meta.description,
      canonicalUrl,
      inLanguage: 'en-IN',
      locale: 'en_IN',
      image,
      type: 'website',
      jsonLd: [
        breadcrumbSchema([
          { name: 'Home', url: BRAND.domain },
          { name: 'HR Tools', url: canonicalUrl },
        ]),
        collectionPageSchema({
          name: 'Free HR Tools & Calculators',
          description: meta.description,
          url: canonicalUrl,
          items: ALL_CALCULATORS.map((tool) => ({
            name: tool.name,
            url: `${BRAND.domain}/tools/${tool.category}/${tool.slug}`,
            description: tool.shortDescription,
          })),
        }),
      ],
    }
  }

  // 3. Category Detail Page
  if (url.startsWith('/categories/')) {
    const slug = url.replace('/categories/', '')
    const cat = getCategoryBySlug(slug)
    const meta = getPageMeta(url)
    const fullTitle = `${meta.title} | ${BRAND.name}`
    const tools = cat ? ALL_CALCULATORS.filter((c) => c.category === cat.id) : []

    return {
      title: fullTitle,
      description: meta.description,
      canonicalUrl,
      inLanguage: 'en-IN',
      locale: 'en_IN',
      image,
      type: 'website',
      jsonLd: [
        breadcrumbSchema([
          { name: 'Home', url: BRAND.domain },
          { name: 'Categories', url: `${BRAND.domain}/categories` },
          { name: cat?.name || 'Category', url: canonicalUrl },
        ]),
        collectionPageSchema({
          name: `${cat?.name || 'HR'} Calculators`,
          description: meta.description,
          url: canonicalUrl,
          items: tools.map((t) => ({
            name: t.name,
            url: `${BRAND.domain}/tools/${t.category}/${t.slug}`,
            description: t.shortDescription,
          })),
        }),
      ],
    }
  }

  // 4. Calculator Tools
  if (url.startsWith('/tools/')) {
    const parts = url.split('/').filter(Boolean)
    const slug = parts[2]
    const calc = slug ? getCalculatorBySlug(slug) : undefined
    const meta = getPageMeta(url, calc)
    const content = calc ? getToolContent(calc) : undefined
    const fullTitle = `${meta.title} | ${BRAND.name}`
    const cat = calc ? getCategoryBySlug(calc.category) : undefined

    const jsonLd = [
      breadcrumbSchema([
        { name: 'Home', url: BRAND.domain },
        { name: cat?.name || 'HR Tools', url: `${BRAND.domain}/categories/${calc?.category || 'hr'}` },
        { name: content?.h1 || meta.h1, url: canonicalUrl },
      ]),
      webApplicationSchema({
        name: content?.h1 || meta.h1,
        description: meta.description,
        url: canonicalUrl,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
      }),
      faqSchema(content?.faqs || []),
    ]

    return {
      title: fullTitle,
      description: meta.description,
      canonicalUrl,
      inLanguage: 'en-IN',
      locale: 'en_IN',
      image,
      type: 'website',
      jsonLd,
    }
  }

  // 5. Blog Posts
  if (url.startsWith('/blog/')) {
    const slug = url.replace('/blog/', '')
    const post = getBlogPost(slug)
    const meta = getPageMeta(url, post)
    const fullTitle = `${meta.title} | ${BRAND.name}`

    const faqs = [
      {
        question: `Who should read "${post?.title || meta.h1}"?`,
        answer: 'HR professionals, finance teams, hiring managers, and salaried employees in India.',
      },
      {
        question: 'Are PeopleKit articles updated for latest statutory rules?',
        answer: 'We review articles regularly against official notifications from EPFO, PFRDA, and Ministry of Labour.',
      },
    ]

    return {
      title: fullTitle,
      description: meta.description,
      canonicalUrl,
      inLanguage: 'en-IN',
      locale: 'en_IN',
      image,
      type: 'article',
      jsonLd: [
        breadcrumbSchema([
          { name: 'Home', url: BRAND.domain },
          { name: 'Blog', url: `${BRAND.domain}/blog` },
          { name: meta.h1, url: canonicalUrl },
        ]),
        articleSchema({
          title: post?.title || meta.h1,
          excerpt: meta.description,
          publishedAt: post?.publishedAt,
          url: canonicalUrl,
        }),
        faqSchema(faqs),
      ],
    }
  }

  // 6. Generic and Static Pages
  const meta = getPageMeta(url)
  const fullTitle = meta.title.includes(BRAND.name) ? meta.title : `${meta.title} | ${BRAND.name}`

  return {
    title: fullTitle,
    description: meta.description,
    canonicalUrl,
    inLanguage,
    locale,
    image,
    type,
    jsonLd: [
      breadcrumbSchema([
        { name: 'Home', url: BRAND.domain },
        { name: meta.h1, url: canonicalUrl },
      ]),
    ],
  }
}

export interface RenderResult {
  html: string
  meta: PageMetadata
}

export function render(url: string): RenderResult {
  const helmetContext = {}

  const appHtml = renderToString(
    <HelmetProvider context={helmetContext}>
      <MemoryRouter initialEntries={[url]}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="tools" element={<Navigate to="/hr-tools" replace />} />
            <Route path="tools/:category/:slug" element={<ToolPage />} />
            <Route path="hr-tools" element={<HrToolsPage />} />
            <Route path="employee-tools" element={<EmployeeToolsPage />} />
            <Route path="templates" element={<TemplatesPage />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="categories/:slug" element={<CategoryDetailPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="blog/:slug" element={<BlogPostPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="terms" element={<TermsPage />} />
            <Route path="disclaimer" element={<DisclaimerPage />} />
            <Route path="changelog" element={<ChangelogPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </HelmetProvider>
  )

  const meta = getPageMetadata(url)

  return {
    html: appHtml,
    meta,
  }
}

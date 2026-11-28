import { Link } from 'react-router-dom'
import type { ToolContentSection } from './toolContentData'

interface ToolContentProps {
  content: ToolContentSection
  children?: React.ReactNode
}

export function ToolContent({ content, children }: ToolContentProps) {
  return (
    <div className="space-y-8">
      {/* 1. Exactly one H1 matching page registry */}
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-white">
          {content.h1}
        </h1>
        {/* 2. Intro paragraph */}
        <p className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {content.intro}
        </p>
      </header>

      {/* Calculator above the fold */}
      {children && <div className="my-6">{children}</div>}

      {/* Main Semantic Content Block */}
      <article className="prose prose-slate dark:prose-invert max-w-none space-y-10">
        {/* 3. How the tool works */}
        <section aria-labelledby="section-how-it-works">
          <h2 id="section-how-it-works" className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {content.howItWorksTitle}
          </h2>
          {content.howItWorksFormula && (
            <div className="my-4 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 whitespace-pre-wrap">
              {content.howItWorksFormula}
            </div>
          )}
          <ul className="mt-4 list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
            {content.howItWorksRules.map((rule, idx) => (
              <li key={idx}>{rule}</li>
            ))}
          </ul>
        </section>

        {/* 4. Example with real numbers */}
        <section aria-labelledby="section-example">
          <h2 id="section-example" className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {content.exampleTitle}
          </h2>
          <div className="mt-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/50">
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {content.exampleText}
            </p>
          </div>
        </section>

        {/* 5. Frequently asked questions (Visible text via native details/summary so DOM has full content) */}
        <section aria-labelledby="section-faqs">
          <h2 id="section-faqs" className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Frequently asked questions
          </h2>
          <div className="mt-4 space-y-3">
            {content.faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 dark:border-slate-800 dark:bg-slate-900/50 open:shadow-xs"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-900 dark:text-white">
                  <span>{faq.question}</span>
                  <span className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-600 transition group-open:rotate-180 dark:bg-slate-800 dark:text-slate-300">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* 6. Related calculators with descriptive anchor text */}
        <section aria-labelledby="section-related">
          <h2 id="section-related" className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Related calculators
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {content.relatedCalculators.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-primary-500 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <Link
                  to={item.path}
                  className="font-semibold text-primary-600 hover:underline dark:text-primary-400 block"
                >
                  {item.name}
                </Link>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {item.anchorText}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Last updated line */}
        <div className="mt-8 border-t border-slate-200 pt-4 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Last updated:{' '}
          <time dateTime={content.dateModified}>
            {new Date(content.dateModified).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </time>
        </div>
      </article>
    </div>
  )
}

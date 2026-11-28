import { Link, useParams } from 'react-router-dom'
import { Seo } from '@/seo/Seo'
import { getBlogPost, getRelatedBlogPosts } from '@/data/blog'
import { getCalculatorBySlug } from '@/data/calculators'
import { BRAND } from '@/config/brand'
import { articleSchema, breadcrumbSchema, faqSchema } from '@/seo/schema'
import { AdSlot } from '@/components/ads/AdSlot'
import { NotFoundPage } from './NotFoundPage'
import { getPageMeta } from '@/seo/pageMeta'

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getBlogPost(slug) : undefined
  if (!post) return <NotFoundPage />

  const path = `/blog/${post.slug}`
  const related = getRelatedBlogPosts(post.slug)
  const meta = getPageMeta(path, post)

  const faqs = [
    {
      question: `Who should read "${post.title}"?`,
      answer: 'HR professionals, hiring managers, payroll admins, and employees seeking transparent workplace practices in India.',
    },
    {
      question: 'Are PeopleKit articles updated for latest statutory rules?',
      answer: 'Yes, we regularly review all regulatory guidance against official notifications from the Ministry of Labour, EPFO, and PFRDA.',
    },
    {
      question: 'Can I use the accompanying calculators without signup?',
      answer: 'Yes. All calculators on PeopleKit run client-side in your browser for free with no account or registration required.',
    },
  ]

  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', url: BRAND.domain },
      { name: 'Blog', url: `${BRAND.domain}/blog` },
      { name: meta.h1 || post.title, url: `${BRAND.domain}${path}` },
    ]),
    articleSchema({
      title: post.title,
      excerpt: post.excerpt,
      publishedAt: post.publishedAt,
      url: `${BRAND.domain}${path}`,
    }),
    faqSchema(faqs),
  ]

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={path}
        type="article"
        jsonLd={jsonLd}
      />

      <article className="mx-auto max-w-3xl px-4 py-10 lg:px-6">
        <nav className="text-sm text-slate-500 mb-4">
          <Link to="/" className="hover:underline">Home</Link> /{' '}
          <Link to="/blog" className="hover:underline">Blog</Link> /{' '}
          <span className="capitalize">{post.category}</span>
        </nav>

        {/* Single H1 matching pageMeta registry */}
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-white">
          {meta.h1 || post.title}
        </h1>

        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          Published {post.publishedAt} · By {post.author} · {post.readTime} min read
        </p>

        <AdSlot placement="inContent" />

        {/* Custom Article Content for Target Priority Posts */}
        {post.slug === 'employee-handbook-must-haves' ? (
          <div className="prose prose-slate dark:prose-invert mt-8 max-w-none space-y-6">
            <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              An employee handbook serves as the operational constitution of an organization. It establishes workplace culture, aligns employee expectations, and shields the business from statutory compliance liabilities. Whether you have 10 employees or 1,000, here are the <strong>12 essential sections</strong> every comprehensive employee handbook must include.
            </p>

            <h2>1. Company Overview, Mission &amp; Core Values</h2>
            <p>
              Introduce your company's founding story, mission statement, and operational values. This section sets the cultural tone for newly onboarded staff and outlines the standard of integrity expected across teams.
            </p>

            <h2>2. Employment Basics, Probation &amp; Confirmation</h2>
            <p>
              Clarify employment classifications (full-time, part-time, fixed-term, intern) and outline the probation evaluation process. Typically lasting 3 to 6 months, probation requires documented performance reviews before formal confirmation. Check timelines using the <Link to="/tools/hr/probation-period-calculator" className="text-primary-600 underline">Probation Period Calculator</Link>.
            </p>

            <h2>3. Work Hours, Attendance &amp; Remote Work Policies</h2>
            <p>
              Define core working hours, shifts, attendance tracking mechanisms, overtime guidelines, and hybrid work flexibility. Clarify expectations for punctuality and unplanned absence reporting. Calculate presence rates with our <Link to="/tools/leave/attendance-calculator" className="text-primary-600 underline">Attendance Percentage Calculator</Link>.
            </p>

            <h2>4. Compensation, Payslip Breakdown &amp; Deductions</h2>
            <p>
              Detail your monthly pay schedule, salary structure components (Basic, HRA, Special Allowance), and mandatory statutory deductions including EPF, Professional Tax, and TDS. Model your monthly take-home pay using the <Link to="/tools/salary/in-hand-salary-calculator" className="text-primary-600 underline">In-Hand Salary Calculator</Link> and <Link to="/tools/salary/cost-to-company-calculator" className="text-primary-600 underline">Cost to Company Calculator</Link>.
            </p>

            <h2>5. Leave Policy &amp; Paid Time Off</h2>
            <p>
              Detail annual leave entitlements (Earned Leave, Casual Leave, Sick Leave, Maternity/Paternity Leave) in accordance with applicable state Shops &amp; Establishments Acts or Factories Act. Specify accrual, carry-forward limits, and encashment rules. Plan balances with the <Link to="/tools/leave/leave-balance-calculator" className="text-primary-600 underline">Leave Balance Calculator</Link> and <Link to="/tools/leave/holiday-calculator" className="text-primary-600 underline">Holiday Entitlement Calculator</Link>.
            </p>

            <h2>6. Prevention of Sexual Harassment (POSH) &amp; Equal Opportunity</h2>
            <p>
              Under the POSH Act, 2013, every organization with 10 or more employees must outline a strict zero-tolerance anti-harassment policy, explain reporting mechanisms, and define the composition of the Internal Committee (IC).
            </p>

            <h2>7. Code of Conduct, Ethics &amp; Conflict of Interest</h2>
            <p>
              Establish guidelines for professional conduct, workplace attire, gifts from vendors, moonlighting/dual employment restrictions, and social media commentary regarding company affairs.
            </p>

            <h2>8. Information Security, Device Usage &amp; Data Privacy</h2>
            <p>
              Define proper use of company hardware, email accounts, proprietary code, passwords, and client confidential information. State clear guidelines regarding remote wipe permissions and monitoring of company-owned devices.
            </p>

            <h2>9. Performance Appraisals, Increments &amp; Promotions</h2>
            <p>
              Outline how performance goals are set (OKRs/KPIs), appraisal review cadences, and criteria for merit-based salary revisions. Use the <Link to="/tools/salary/salary-increment-calculator" className="text-primary-600 underline">Salary Increment Calculator</Link> and <Link to="/tools/career/promotion-eligibility-calculator" className="text-primary-600 underline">Promotion Eligibility Calculator</Link> during appraisal cycles.
            </p>

            <h2>10. Health, Workplace Safety &amp; Disciplinary Procedures</h2>
            <p>
              Provide basic workplace safety instructions, emergency fire evacuation protocols, and describe progressive disciplinary actions (verbal warnings, formal PIP, termination) for policy violations.
            </p>

            <h2>11. Resignation, Notice Period &amp; Buyout Guidelines</h2>
            <p>
              Set transparent resignation procedures, mandatory notice periods (30, 60, or 90 days), and rules regarding notice buyouts or leave adjustment during notice. Use the <Link to="/tools/hr/notice-period-calculator" className="text-primary-600 underline">Notice Period Calculator</Link> and <Link to="/tools/career/resignation-letter-generator" className="text-primary-600 underline">Resignation Letter Generator</Link>.
            </p>

            <h2>12. Exit Formalities, Relieving Letters &amp; Gratuity Payouts</h2>
            <p>
              Explain the Full &amp; Final (F&amp;F) settlement process, company asset handover, non-compete/NDA reminders, issuance of relieving certificates, and statutory gratuity eligibility for employees with over 5 years of service. Calculate statutory gratuity with our <Link to="/tools/pf-retirement/gratuity-calculator" className="text-primary-600 underline">Gratuity Calculator</Link> and draft letters via the <Link to="/tools/career/experience-letter-generator" className="text-primary-600 underline">Experience Letter Generator</Link>.
            </p>
          </div>
        ) : post.slug === 'hr-metrics-every-manager-needs' ? (
          <div className="prose prose-slate dark:prose-invert mt-8 max-w-none space-y-6">
            <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              Data-driven talent management starts with tracking the right HR metrics. Measuring key operational indicators enables people managers and leadership teams to control hiring expenses, predict retention bottlenecks, and optimize workforce expenditure. Here are the core HR metrics every manager needs to monitor, complete with official calculation formulas.
            </p>

            <h2>1. Employee Turnover &amp; Attrition Rate</h2>
            <p>
              Turnover measures the proportion of your workforce that departs during a given timeframe. Tracking voluntary vs. involuntary attrition helps identify management gaps or uncompetitive compensation:
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm dark:border-slate-800 dark:bg-slate-900">
              Attrition % = (Number of Leavers during period / Average Headcount) × 100
            </div>
            <p>
              Benchmark and monitor your team rate with the <Link to="/tools/hr/employee-turnover-calculator" className="text-primary-600 underline">Employee Turnover Calculator</Link>.
            </p>

            <h2>2. Fully Loaded Cost per Employee (Employer Cost)</h2>
            <p>
              A common budgeting error is planning solely on basic gross salary. An employee's true employer cost includes statutory PF/ESI contributions, gratuity provisions, group medical insurance, and physical/digital workspace overheads:
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm dark:border-slate-800 dark:bg-slate-900">
              Total Cost = Gross Salary + Statutory Contributions + Benefits + Allocated Overheads
            </div>
            <p>
              Run fully loaded projections using the <Link to="/tools/analytics/employee-cost-calculator" className="text-primary-600 underline">Employee Cost Calculator</Link> and <Link to="/tools/analytics/workforce-cost-calculator" className="text-primary-600 underline">Workforce Cost Calculator</Link>.
            </p>

            <h2>3. Time to Hire &amp; Time to Fill</h2>
            <p>
              Time to hire measures recruiting efficiency from candidate application to formal job acceptance. Long timelines elevate requisition costs and risk candidate drop-off:
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm dark:border-slate-800 dark:bg-slate-900">
              Time to Hire = Date Offer Accepted − Date Candidate Applied
            </div>
            <p>
              Track hiring efficiency with our <Link to="/tools/recruitment/time-to-hire-calculator" className="text-primary-600 underline">Time to Hire Calculator</Link>.
            </p>

            <h2>4. Cost per Hire</h2>
            <p>
              Evaluating total recruitment expenditure (job board listings, recruiter fees, referral bonuses, assessment tooling) divided by total hires helps validate talent acquisition ROI:
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm dark:border-slate-800 dark:bg-slate-900">
              Cost per Hire = (Total Internal Recruiting Costs + Total External Costs) / Total Hires
            </div>
            <p>
              Evaluate talent expenses using the <Link to="/tools/recruitment/cost-per-hire-calculator" className="text-primary-600 underline">Cost per Hire Calculator</Link> and <Link to="/tools/recruitment/recruitment-roi-calculator" className="text-primary-600 underline">Recruitment ROI Calculator</Link>.
            </p>

            <h2>5. Absenteeism Rate</h2>
            <p>
              Chronic unplanned absenteeism signals employee disengagement or burnout. Calculate the lost day percentage:
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm dark:border-slate-800 dark:bg-slate-900">
              Absenteeism % = (Unplanned Days Absent / Total Available Work Days) × 100
            </div>
            <p>
              Monitor attendance health using the <Link to="/tools/leave/attendance-calculator" className="text-primary-600 underline">Attendance Percentage Calculator</Link>.
            </p>
          </div>
        ) : (
          <div className="prose prose-slate dark:prose-invert mt-8 max-w-none space-y-6">
            <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              {post.excerpt}
            </p>
            <h2>Overview</h2>
            <p>
              This guide provides practical insights on {post.title.toLowerCase()} for Indian workplaces and modern teams. Understanding legal compliance, calculation methodology, and payroll best practices ensures fair and transparent workplace operations.
            </p>
            <h2>Key Takeaways</h2>
            <ul>
              <li>Familiarize yourself with relevant statutory definitions under Indian labour regulations and tax rules.</li>
              <li>Apply standard calculation formulas with real numbers before finalizing offer letters or payroll adjustments.</li>
              <li>Cross-check results using PeopleKit&apos;s free, client-side calculators for instant verification.</li>
            </ul>
            <h2>How PeopleKit Helps</h2>
            <p>
              Pair this article with our free suite of calculators—running 100% in your browser with zero registration required.
            </p>
          </div>
        )}

        {/* Related Calculators */}
        {post.relatedCalculatorSlugs.length > 0 && (
          <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/60">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Related calculators</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 list-none p-0">
              {post.relatedCalculatorSlugs.map((s) => {
                const c = getCalculatorBySlug(s)
                if (!c) return null
                return (
                  <li key={s} className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-800">
                    <Link to={`/tools/${c.category}/${c.slug}`} className="font-semibold text-primary-600 hover:underline dark:text-primary-400 block">
                      {c.name}
                    </Link>
                    <p className="text-xs text-slate-500 mt-1">{c.shortDescription}</p>
                  </li>
                )
              })}
            </ul>
          </section>
        )}

        {/* Related Articles */}
        <section className="mt-10">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Related articles</h2>
          <ul className="mt-3 space-y-2 list-none p-0">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/blog/${r.slug}`} className="text-primary-600 hover:underline dark:text-primary-400">
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  )
}

export interface PageMetaItem {
  title: string // Before brand suffix (unless home)
  description: string
  h1: string
  dateModified?: string
  noindex?: boolean
}

export const staticPageMeta: Record<string, PageMetaItem> = {
  // Home
  '/': {
    title: 'PeopleKit – Free HR & Payroll Calculators for India',
    description:
      'Free HR and payroll calculators: NPS, gratuity, EPF, salary hike, notice period, leave and employee cost. Instant results, no signup.',
    h1: 'Free HR & Payroll Calculators for Modern Teams',
    dateModified: '2026-11-28',
  },
  // Hub & Categories
  '/hr-tools': {
    title: 'Free HR Tools & Payroll Calculators',
    description:
      'Browse free HR and payroll calculators: salary, PF and retirement, leave, and workforce analytics. Fast, accurate, no signup.',
    h1: 'Free HR Tools & Calculators',
    dateModified: '2026-11-28',
  },
  '/categories': {
    title: 'HR & Payroll Calculator Categories',
    description:
      'Explore free HR and payroll calculators by category: salary, tax, PF, leave, recruitment, career and analytics.',
    h1: 'Calculator Categories',
    dateModified: '2026-11-28',
  },
  '/employee-tools': {
    title: 'Employee Tools: Leave & Work Planning',
    description:
      'Free employee tools for leave, work hours, dates, and attendance planning. Fast, accurate calculators with no signup.',
    h1: 'Employee Tools & Calculators',
    dateModified: '2026-11-28',
  },
  '/templates': {
    title: 'Free HR & Workplace Templates',
    description:
      'Free HR letter templates, job offer letters, resignation letters, and experience certificate formats.',
    h1: 'Free HR & Workplace Templates',
    dateModified: '2026-11-28',
  },
  '/resources': {
    title: 'HR & Payroll Resource Library',
    description:
      'Free guides, statutory compliance checklists, and payroll resources for HR managers and business owners.',
    h1: 'HR & Payroll Resources',
    dateModified: '2026-11-28',
  },
  '/blog': {
    title: 'HR, Payroll & Career Insights',
    description:
      'Practical HR and payroll guides, compliance tips, and salary advice for Indian workplaces and modern teams.',
    h1: 'HR & Payroll Insights',
    dateModified: '2026-11-28',
  },
  // Static
  '/about': {
    title: 'About PeopleKit – Free Work & HR Tools',
    description:
      'Learn about PeopleKit, our mission to build transparent, free HR tools, and our local in-browser calculation engine.',
    h1: 'About PeopleKit',
    dateModified: '2026-11-28',
  },
  '/contact': {
    title: 'Contact Us – PeopleKit Support & Feedback',
    description:
      'Get in touch with the PeopleKit team for tool feedback, feature requests, or partnership inquiries.',
    h1: 'Contact Us',
    dateModified: '2026-11-28',
  },
  '/privacy': {
    title: 'Privacy Policy – Data Stays in Browser',
    description:
      'PeopleKit privacy policy: how we protect your information. All calculator inputs run client-side in your browser.',
    h1: 'Privacy Policy',
    dateModified: '2026-11-28',
  },
  '/terms': {
    title: 'Terms of Service – Free Calculator Use',
    description:
      'Terms and conditions for using PeopleKit tools, formulas, letter generators, and workplace resources.',
    h1: 'Terms of Service',
    dateModified: '2026-11-28',
  },
  '/disclaimer': {
    title: 'Statutory & Financial Disclaimer',
    description:
      'Important disclaimers on calculations, tax estimates, PF rules, and statutory labour regulations on PeopleKit.',
    h1: 'Disclaimer',
    dateModified: '2026-11-28',
  },
  '/changelog': {
    title: 'Product Changelog & Tool Updates',
    description:
      'Recent updates, new calculators, formula revisions, and feature enhancements across PeopleKit tools.',
    h1: 'Changelog',
    dateModified: '2026-11-28',
  },

  // Category Pages
  '/categories/salary': {
    title: 'Salary & Compensation Calculators',
    description:
      'Free salary calculators for India: in-hand take-home, CTC breakdown, hike percentage, and daily wages. Instant, no signup.',
    h1: 'Salary & Compensation Calculators',
    dateModified: '2026-11-28',
  },
  '/categories/tax': {
    title: 'Income Tax Calculators for India',
    description:
      'Compare old vs new tax regime, calculate cess, surcharge, and TDS deductions accurately. Free online tax tools.',
    h1: 'Income Tax Calculators',
    dateModified: '2026-11-28',
  },
  '/categories/pf-retirement': {
    title: 'PF, NPS & Retirement Calculators',
    description:
      'Calculate EPF maturity, NPS pension corpus, PPF growth, and statutory gratuity using official formulas.',
    h1: 'PF & Retirement Calculators',
    dateModified: '2026-11-28',
  },
  '/categories/hr': {
    title: 'HR Operations & Notice Calculators',
    description:
      'Calculate notice periods, last working day, joining dates, employee turnover, and experience tenure.',
    h1: 'HR Operations Calculators',
    dateModified: '2026-11-28',
  },
  '/categories/leave': {
    title: 'Leave & Attendance Calculators',
    description:
      'Free leave balance, attendance percentage, holiday entitlement, and leave encashment calculators.',
    h1: 'Leave & Attendance Calculators',
    dateModified: '2026-11-28',
  },
  '/categories/recruitment': {
    title: 'Recruitment & Hiring Cost Tools',
    description:
      'Calculate cost per hire, time to hire, and recruitment ROI to optimize your talent acquisition budget.',
    h1: 'Recruitment Calculators',
    dateModified: '2026-11-28',
  },
  '/categories/career': {
    title: 'Career & Letter Generators',
    description:
      'Generate professional resignation letters, experience letters, counter-offers, and check promotion eligibility.',
    h1: 'Career & Document Generators',
    dateModified: '2026-11-28',
  },
  '/categories/analytics': {
    title: 'Workforce & Cost Analytics Tools',
    description:
      'Calculate fully loaded employee cost, team payroll budgets, and workforce overhead multipliers.',
    h1: 'Workforce Analytics Calculators',
    dateModified: '2026-11-28',
  },

  // APPENDIX A: Primary Target Tools
  '/tools/hr/joining-date-calculator': {
    title: 'Joining Date Calculator – Offer to Join Date',
    description:
      'Free joining date calculator. Enter your last working day or notice period to find your joining date at a new company. No signup, instant.',
    h1: 'Joining Date Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/pf-retirement/nps-calculator': {
    title: 'NPS Calculator – Pension, Corpus & Lump Sum',
    description:
      'Free NPS calculator to estimate your retirement corpus, monthly pension and lump sum. Enter age, contribution and return. No signup.',
    h1: 'NPS Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/salary/salary-increment-calculator': {
    title: 'Salary Increment Calculator – Hike % & New CTC',
    description:
      'Free salary increment calculator. Find your hike percentage, new monthly salary and new annual CTC from old and new pay. No signup.',
    h1: 'Salary Increment Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/hr/notice-period-calculator': {
    title: 'Notice Period Calculator – Last Working Day',
    description:
      'Free notice period calculator. Enter your resignation date and notice days to get your last working day. Instant result, no signup.',
    h1: 'Notice Period Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/analytics/employee-cost-calculator': {
    title: 'Employee Cost Calculator – True Cost to Employer',
    description:
      'Free employee cost calculator. Add salary, PF, insurance, benefits and overheads to see the true monthly and annual cost of an employee.',
    h1: 'Employee Cost Calculator (Employer Cost)',
    dateModified: '2026-11-28',
  },
  '/tools/leave/attendance-calculator': {
    title: 'Attendance Percentage Calculator – Free Online',
    description:
      'Free attendance calculator. Enter working days and days present to get your attendance percentage instantly. No signup needed.',
    h1: 'Attendance Percentage Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/salary/daily-wage-calculator': {
    title: 'Daily Wage Calculator – Per Day Salary',
    description:
      'Free daily wage calculator. Convert monthly salary into per-day pay using calendar days or working days. Instant, no signup.',
    h1: 'Daily Wage Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/leave/holiday-calculator': {
    title: 'Holiday Entitlement Calculator – Free Online',
    description:
      'Free holiday entitlement calculator. Work out your annual leave days, pro-rata for part-year joiners. Instant result, no signup.',
    h1: 'Holiday Entitlement Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/leave/leave-balance-calculator': {
    title: 'Leave Balance Calculator – Accrual & Encashment',
    description:
      'Free leave balance calculator. Calculate leave accrued, pro-rata leave for joiners and leavers, and leave encashment. No signup.',
    h1: 'Leave Balance Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/pf-retirement/gratuity-calculator': {
    title: 'Gratuity Calculator – India (15/26 Formula)',
    description:
      'Free gratuity calculator using the 15/26 formula. Enter last drawn salary and years of service to estimate your gratuity. No signup.',
    h1: 'Gratuity Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/pf-retirement/epf-calculator': {
    title: 'EPF Calculator 2026 – PF Balance & Maturity',
    description:
      'Free EPF calculator for 2026. Estimate your PF corpus at retirement from basic salary, contributions and interest rate. No signup.',
    h1: 'EPF Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/hr/last-working-day-calculator': {
    title: 'Last Working Day Calculator – Notice Period',
    description:
      'Free last working day calculator. Add notice days to your resignation date and get your exit date. Instant result, no signup.',
    h1: 'Last Working Day Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/career/resignation-letter-generator': {
    title: 'Resignation Letter Generator – Free Online',
    description:
      'Free resignation letter generator. Create a professional resignation letter in seconds, then copy or download it. No signup.',
    h1: 'Resignation Letter Generator',
    dateModified: '2026-11-28',
  },
  '/tools/career/experience-letter-generator': {
    title: 'Experience Letter Generator – Free Online',
    description:
      'Free experience letter generator. Create an experience certificate with role, dates and conduct in seconds. Copy or download.',
    h1: 'Experience Letter Generator',
    dateModified: '2026-11-28',
  },
  '/tools/career/promotion-eligibility-calculator': {
    title: 'Promotion Eligibility Calculator – Free',
    description:
      'Free promotion eligibility calculator. Check your time in role, performance and criteria to see if you are ready for promotion.',
    h1: 'Promotion Eligibility Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/hr/employee-turnover-calculator': {
    title: 'Employee Turnover Calculator – Attrition Rate',
    description:
      'Free employee turnover calculator. Calculate attrition rate from leavers and average headcount with the standard formula.',
    h1: 'Employee Turnover Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/tax/surcharge-calculator': {
    title: 'Surcharge on Income Tax Calculator – India',
    description:
      'Free surcharge calculator for income tax in India. Check surcharge slab, marginal relief and total tax. No signup.',
    h1: 'Income Tax Surcharge Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/tax/new-regime-tax-calculator': {
    title: 'New Tax Regime Calculator – India',
    description:
      'Free new tax regime calculator for India. Enter income and see tax, cess and take-home. Compare with the old regime.',
    h1: 'New Tax Regime Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/tax/old-regime-tax-calculator': {
    title: 'Old Tax Regime Calculator – With Deductions',
    description:
      'Free old tax regime calculator for India. Add 80C, HRA and home loan interest deductions to see your tax. No signup.',
    h1: 'Old Tax Regime Calculator',
    dateModified: '2026-11-28',
  },
  '/tools/salary/cost-to-company-calculator': {
    title: 'Cost to Company (CTC) Calculator – Breakup',
    description:
      'Free CTC calculator. Break down cost to company into basic, HRA, PF and in-hand pay. Instant result, no signup.',
    h1: 'Cost to Company Calculator',
    dateModified: '2026-11-28',
  },

  // APPENDIX A: Blog Posts
  '/blog/employee-handbook-must-haves': {
    title: 'Employee Handbook Must-Haves: 12 Sections to Include',
    description:
      'A practical checklist of what every employee handbook should cover: policies, leave, conduct, payroll and compliance.',
    h1: 'Employee Handbook Must-Haves',
    dateModified: '2026-11-28',
  },
  '/blog/hr-metrics-every-manager-needs': {
    title: 'HR Metrics Every Manager Needs to Track',
    description:
      'The key HR metrics managers should track, with formulas for turnover, absenteeism, time to hire and cost per hire.',
    h1: 'HR Metrics Every Manager Needs',
    dateModified: '2026-11-28',
  },
}

/**
 * Returns metadata for any route, falling back to Appendix A formula for tools/blogs.
 */
export function getPageMeta(pathname: string, toolOrBlogData?: { name?: string; title?: string; shortDescription?: string; excerpt?: string }): PageMetaItem {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '')

  if (staticPageMeta[cleanPath]) {
    return staticPageMeta[cleanPath]
  }

  // Handle calculator route formula: {Tool name} – {main output}
  if (cleanPath.startsWith('/tools/')) {
    const name = toolOrBlogData?.name || 'Calculator'
    const desc = toolOrBlogData?.shortDescription || 'Instant calculations in your browser.'
    // Keep title before brand <= 48 chars
    let title = `${name} – Free Online`
    if (title.length > 48) {
      title = name.slice(0, 48)
    }
    const description = `Free ${name}. ${desc} No signup, instant result.`.slice(0, 155)
    return {
      title,
      description,
      h1: name,
      dateModified: '2026-11-28',
    }
  }

  // Handle blog post formula
  if (cleanPath.startsWith('/blog/')) {
    const title = toolOrBlogData?.title || 'HR & Payroll Guide'
    const desc = toolOrBlogData?.excerpt || 'Practical guide for HR teams, payroll admins, and employees.'
    return {
      title: title.slice(0, 50),
      description: desc.slice(0, 155),
      h1: title,
      dateModified: '2026-11-28',
    }
  }

  // Generic fallback
  return {
    title: 'Free HR & Payroll Calculators',
    description:
      'Free HR and payroll calculators: NPS, gratuity, salary increment, leave balance and workforce cost. Fast, accurate, no signup.',
    h1: 'Free HR & Payroll Calculators',
    dateModified: '2026-11-28',
  }
}

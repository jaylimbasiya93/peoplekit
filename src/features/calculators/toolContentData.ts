import type { CalculatorDefinition } from '@/types/calculator'
import { getPageMeta } from '@/seo/pageMeta'

export interface ToolContentSection {
  h1: string
  intro: string
  howItWorksTitle: string
  howItWorksFormula?: string
  howItWorksRules: string[]
  exampleTitle: string
  exampleText: string
  faqs: { question: string; answer: string }[]
  relatedCalculators: { name: string; path: string; anchorText: string }[]
  dateModified: string
}

export const customToolContent: Record<string, ToolContentSection> = {
  // B1. Joining Date Calculator
  'joining-date-calculator': {
    h1: 'Joining Date Calculator',
    intro:
      'The joining date calculator helps you find when you can start a new job. Enter your resignation date and notice period (or your last working day) and get your earliest joining date. It is free, runs in your browser and needs no signup.',
    howItWorksTitle: 'How the joining date calculator works',
    howItWorksFormula: 'Last working day = Resignation date + Notice days\nEarliest joining date = Last working day + 1 day (adjusted for weekends/holidays)',
    howItWorksRules: [
      'Your last working day is your resignation date plus your notice period.',
      'Your earliest joining date at the new company is usually the next working day after your last working day, unless you agree a later start with the new employer.',
      'Some employers count the resignation day as day 1 and others start counting the next day, so check your offer letter and resignation acceptance email.',
    ],
    exampleTitle: 'Example',
    exampleText:
      'Your resignation is accepted on 1 December 2026 and your notice period is 30 calendar days. Your last working day is 31 December 2026, so your earliest joining date is 1 January 2027 (a holiday, so many employers will set 2 January 2027).',
    faqs: [
      {
        question: 'How do I calculate my joining date after resignation?',
        answer:
          'Add your notice period to your resignation date to get your last working day, then add one day for your earliest joining date. Confirm the start day with your new employer.',
      },
      {
        question: 'Does the notice period include weekends and holidays?',
        answer:
          'Usually yes, notice is counted in calendar days unless your contract says working days. Check your appointment letter.',
      },
      {
        question: 'Can I join earlier than my notice period ends?',
        answer:
          'Only if your current employer agrees to a shorter notice or waives part of it, sometimes with a buyout. Get the waiver in writing.',
      },
      {
        question: 'What is the difference between last working day and relieving date?',
        answer:
          'The last working day is your final day at work. The relieving date is the date HR formally ends your employment, and it can be the same or a few days later.',
      },
      {
        question: 'What should I do if my new employer wants me to join sooner?',
        answer:
          'Ask your current employer for early release, and discuss a later start or a notice buyout with the new employer before accepting.',
      },
    ],
    relatedCalculators: [
      { name: 'Notice Period Calculator', path: '/tools/hr/notice-period-calculator', anchorText: 'Calculate notice period and exit dates' },
      { name: 'Last Working Day Calculator', path: '/tools/hr/last-working-day-calculator', anchorText: 'Determine your final working day' },
      { name: 'Experience Letter Generator', path: '/tools/career/experience-letter-generator', anchorText: 'Draft an experience certificate format' },
      { name: 'Resignation Letter Generator', path: '/tools/career/resignation-letter-generator', anchorText: 'Generate formal resignation letter' },
    ],
    dateModified: '2026-11-28',
  },

  // B2. NPS Calculator
  'nps-calculator': {
    h1: 'NPS Calculator',
    intro:
      'The NPS calculator estimates how much pension wealth you can build under the National Pension System. Enter your age, monthly contribution and expected return to see your projected corpus, lump sum and monthly pension. It is free and your data never leaves your browser.',
    howItWorksTitle: 'How the NPS calculator works',
    howItWorksFormula: 'Corpus = Future value of monthly contributions at assumed return\nPension = Annuity purchase amount × Assumed annuity rate / 12',
    howItWorksRules: [
      'NPS contributions are invested and compound until retirement. The calculator projects your corpus using your monthly contribution, the years until retirement and your assumed annual return.',
      'At retirement, under PFRDA regulations, up to 60% of the accumulated corpus can be withdrawn as a 100% tax-free lump sum under Section 10(12A).',
      'A minimum of 40% of the corpus must be utilized to purchase a life annuity that pays a regular monthly pension.',
    ],
    exampleTitle: 'Example',
    exampleText:
      'A 30-year-old contributes ₹5,000 per month until age 60 (30 years, 360 monthly contributions) at an assumed 10% annual return. The projected corpus accumulates to ₹1,13,96,627. Under the standard 60/40 rule, the tax-free lump sum withdrawal is ₹68,37,976, and the remaining 40% annuity investment of ₹45,58,651 at a 6% annual annuity rate yields an estimated monthly pension of ₹22,793.',
    faqs: [
      {
        question: 'What is NPS?',
        answer:
          'The National Pension System is a voluntary retirement savings scheme regulated by PFRDA. Your contributions are invested in market-linked funds and build a retirement corpus.',
      },
      {
        question: 'How is the NPS pension calculated?',
        answer:
          'The part of your corpus used to buy an annuity is multiplied by the annuity rate to give your yearly pension, which is paid monthly.',
      },
      {
        question: 'Is the NPS lump sum tax free?',
        answer:
          'Yes. Under Section 10(12A) of the Income Tax Act, the 60% lump sum withdrawal at age 60 is completely tax-exempt. The 40% annuity purchase is also exempt, though monthly pension payouts are taxable as income.',
      },
      {
        question: 'What return should I assume?',
        answer:
          'Past equity-heavy NPS returns have varied, so use a conservative figure and test a few scenarios (for example 8%, 10%, 12%).',
      },
      {
        question: 'Can I make withdrawals before age 60?',
        answer:
          'Partial withdrawals up to 25% of your own contributions are allowed after 3 years for specific reasons (education, illness, home). Premature full exit requires 80% annuity unless the corpus is ₹2.5 Lakh or less.',
      },
    ],
    relatedCalculators: [
      { name: 'EPF Calculator', path: '/tools/pf-retirement/epf-calculator', anchorText: 'Estimate your statutory EPF retirement corpus' },
      { name: 'Gratuity Calculator', path: '/tools/pf-retirement/gratuity-calculator', anchorText: 'Calculate gratuity payout using 15/26 formula' },
      { name: 'Pension Calculator', path: '/tools/pf-retirement/pension-calculator', anchorText: 'Estimate monthly pension from retirement corpus' },
      { name: 'Old Tax Regime Calculator', path: '/tools/tax/old-regime-tax-calculator', anchorText: 'Calculate 80CCD(1B) additional tax benefits' },
    ],
    dateModified: '2026-11-28',
  },

  // B3. Salary Increment Calculator
  'salary-increment-calculator': {
    h1: 'Salary Increment Calculator',
    intro:
      'The salary increment calculator shows your hike percentage, new monthly salary and new annual CTC from your old and new pay. Use it for appraisals, promotions and job-switch offers. It is free and works in your browser.',
    howItWorksTitle: 'How the salary increment calculator works',
    howItWorksFormula: 'Hike % = (New salary - Old salary) / Old salary × 100\nNew salary = Old salary × (1 + Hike % / 100)\nAnnual CTC = Monthly CTC × 12',
    howItWorksRules: [
      'Hike percentage compares the difference between new and old salary against the base old salary.',
      'New CTC applies the increment percentage across annual pay components.',
      'You can enter either the new salary or the percentage hike and the calculator fills in the rest.',
    ],
    exampleTitle: 'Example',
    exampleText:
      'Current CTC is ₹6,00,000 per year and the new CTC is ₹7,20,000. The hike is (7,20,000 - 6,00,000) / 6,00,000 × 100 = 20%. Monthly CTC rises from ₹50,000 to ₹60,000, an increase of ₹10,000 per month.',
    faqs: [
      {
        question: 'How do I calculate salary hike percentage?',
        answer:
          'Subtract your old salary from your new salary, divide by the old salary and multiply by 100.',
      },
      {
        question: 'What is a good salary increment in India?',
        answer:
          'It depends on industry, role and performance, and typical annual hikes vary widely by company. Compare with your market and your performance rating.',
      },
      {
        question: 'Is hike calculated on CTC or basic salary?',
        answer:
          'Most companies quote hike on fixed CTC, but some apply it to basic pay. Check your appraisal letter.',
      },
      {
        question: 'How do I calculate my new in-hand salary after a hike?',
        answer:
          'A higher CTC raises basic, HRA and deductions together, so use the CTC or in-hand salary calculator for the exact take-home.',
      },
      {
        question: 'What is the difference between increment and hike?',
        answer:
          'Both mean a raise. "Increment" usually refers to a regular appraisal raise, while "hike" is often used for a larger jump such as a job switch.',
      },
    ],
    relatedCalculators: [
      { name: 'CTC Calculator', path: '/tools/salary/ctc-calculator', anchorText: 'Reverse-calculate CTC from target take-home' },
      { name: 'Cost to Company Calculator', path: '/tools/salary/cost-to-company-calculator', anchorText: 'Calculate itemized employer CTC components' },
      { name: 'Promotion Eligibility Calculator', path: '/tools/career/promotion-eligibility-calculator', anchorText: 'Check eligibility for promotion cycle' },
      { name: 'In-Hand Salary Calculator', path: '/tools/salary/in-hand-salary-calculator', anchorText: 'Convert new CTC into monthly take-home' },
    ],
    dateModified: '2026-11-28',
  },

  // B4. Notice Period Calculator
  'notice-period-calculator': {
    h1: 'Notice Period Calculator',
    intro:
      'The notice period calculator gives your last working day from your resignation date and notice days. Use it before you resign or when planning a job switch. It is free, instant and private.',
    howItWorksTitle: 'How the notice period calculator works',
    howItWorksFormula: 'Last working day = Resignation date + Notice days\nDays remaining = Last working day - Today',
    howItWorksRules: [
      'Notice is usually counted in calendar days from the date of formal resignation submission.',
      'Some contracts count working days or exclude leave taken during notice, so check your appointment letter.',
      'Buyout options and early relieves require explicit written HR waiver.',
    ],
    exampleTitle: 'Example',
    exampleText:
      'You resign on 15 January 2027 with a 60-day notice period. Your last working day is 16 March 2027, so you have 60 days left from the resignation date.',
    faqs: [
      {
        question: 'How do I calculate my notice period?',
        answer:
          'Add the number of notice days in your contract to the date you submit your resignation.',
      },
      {
        question: 'Does the notice period include weekends and holidays?',
        answer:
          'Usually yes, if the contract says calendar days. If it says working days, weekends and holidays are excluded.',
      },
      {
        question: 'Can leave be adjusted against my notice period?',
        answer:
          'Many employers do not allow it, and some extend notice by the leave taken. Confirm with HR.',
      },
      {
        question: 'Can I buy out my notice period?',
        answer:
          'Often possible if your company allows a buyout. The cost is normally the salary for the unserved days, but the policy varies.',
      },
      {
        question: 'What is the standard notice period in India?',
        answer:
          'It commonly ranges from 30 to 90 days depending on role and company, so always follow your own contract.',
      },
    ],
    relatedCalculators: [
      { name: 'Last Working Day Calculator', path: '/tools/hr/last-working-day-calculator', anchorText: 'Calculate final working day from notice' },
      { name: 'Joining Date Calculator', path: '/tools/hr/joining-date-calculator', anchorText: 'Estimate earliest joining date at new company' },
      { name: 'Resignation Letter Generator', path: '/tools/career/resignation-letter-generator', anchorText: 'Create formal resignation letter template' },
      { name: 'Experience Letter Generator', path: '/tools/career/experience-letter-generator', anchorText: 'Generate experience certificate draft' },
    ],
    dateModified: '2026-11-28',
  },

  // B5. Employee Cost Calculator
  'employee-cost-calculator': {
    h1: 'Employee Cost Calculator (Employer Cost)',
    intro:
      'The employee cost calculator, also called an employer cost calculator, shows the true cost of hiring someone. Enter salary, statutory contributions, benefits and overheads to see the fully loaded monthly and annual cost to the employer. It is free and runs in your browser.',
    howItWorksTitle: 'How the employee cost calculator works',
    howItWorksFormula: 'Total cost = Gross salary + Employer statutory contributions + Benefits + Overheads\nCost multiplier = Total cost / Gross salary',
    howItWorksRules: [
      'The true cost of an employee is more than salary. The calculator adds employer PF and other statutory contributions, insurance, bonus and benefits, and overheads such as equipment, software and office space.',
      'Benefits and overhead percentages are applied directly to annual base salary.',
      'The resulting cost multiplier indicates the fully loaded overhead markup factor per employee.',
    ],
    exampleTitle: 'Example',
    exampleText:
      'An employee earns ₹50,000 per month (₹6,00,000 gross annual salary). Employer statutory contributions and insurance benefits are 14% (₹7,000/month or ₹84,000/year) and allocated operational overheads are 10% (₹5,000/month or ₹60,000/year). Total monthly cost is ₹62,000 and total annual cost is ₹7,44,000, representing a cost multiplier of 1.24× times salary.',
    faqs: [
      {
        question: 'What is the true cost of an employee?',
        answer:
          'It is salary plus employer contributions, benefits and overheads. It is usually higher than the salary figure alone.',
      },
      {
        question: 'How do I calculate employer cost for one employee?',
        answer:
          'Add gross salary, employer PF, insurance, bonus, benefits and allocated overheads, then multiply by 12 for the annual cost.',
      },
      {
        question: 'What does the cost multiplier mean?',
        answer:
          'It compares total employer cost with gross salary. A multiplier of 1.25 means each ₹100 of salary costs ₹125.',
      },
      {
        question: 'Does the calculator include recruitment cost?',
        answer:
          'Recruitment and onboarding are one-time costs. Add them as an input or use the Recruitment ROI Calculator.',
      },
      {
        question: 'Can I use this outside India?',
        answer:
          'Yes. Enter your own contribution rates and benefits for any country. Statutory defaults follow Indian rules.',
      },
    ],
    relatedCalculators: [
      { name: 'Workforce Cost Calculator', path: '/tools/analytics/workforce-cost-calculator', anchorText: 'Model team and departmental workforce budgets' },
      { name: 'Cost to Company Calculator', path: '/tools/salary/cost-to-company-calculator', anchorText: 'Calculate itemized CTC add-ons and breakup' },
      { name: 'Recruitment ROI Calculator', path: '/tools/recruitment/recruitment-roi-calculator', anchorText: 'Measure return on hiring and talent acquisition' },
      { name: 'Team Salary Calculator', path: '/tools/analytics/team-salary-calculator', anchorText: 'Sum member compensation for annual payroll' },
    ],
    dateModified: '2026-11-28',
  },
}

/**
 * Generates Template B content for any tool not defined in customToolContent.
 */
export function getToolContent(calc: CalculatorDefinition): ToolContentSection {
  if (customToolContent[calc.slug]) {
    return customToolContent[calc.slug]
  }

  const meta = getPageMeta(`/tools/${calc.category}/${calc.slug}`, calc)

  // Derive formula & rules from tool definition
  const formula = calc.formula || `${calc.name} = Input variables evaluated via standard calculation`
  const explanation = calc.formulaExplanation || `This calculation uses standard payroll and HR parameters without hidden assumptions.`

  // Generate real example numbers
  let exampleText = `For standard inputs, the ${calc.name.toLowerCase()} evaluates the formula accurately. For example, applying typical baseline values yields an instant, transparent breakdown as shown in the calculator table above.`
  if (calc.examples && calc.examples.length > 0) {
    const ex = calc.examples[0]
    const inStr = Object.entries(ex.inputs).map(([k, v]) => `${k}: ${v}`).join(', ')
    const outStr = Object.entries(ex.outputs).map(([k, v]) => `${k}: ${v}`).join(', ')
    exampleText = `Example: With ${inStr}, the resulting output is ${outStr}. Run your own figures in the calculator above for instant results.`
  }

  // Generate search-intent FAQs
  const faqs = [
    {
      question: `How do I calculate ${calc.name.toLowerCase()}?`,
      answer: `Use the formula: ${formula}. Enter your relevant numbers in the fields above, and the calculation runs instantly in your browser without saving any data.`,
    },
    {
      question: `Is this ${calc.name.toLowerCase()} free to use?`,
      answer: `Yes, PeopleKit provides completely free, unlimited access to all HR and payroll calculators with no account or registration required.`,
    },
    {
      question: `Does PeopleKit store my inputs or results?`,
      answer: `No. All calculations run strictly client-side inside your browser engine. None of your salary, dates, or sensitive business figures are ever transmitted to any server.`,
    },
    {
      question: `Can I export or share my calculation results?`,
      answer: `Yes, you can copy output values, bookmark your configuration, or export your results directly from your browser.`,
    },
  ]

  // Related calculators
  const relatedCalculators = calc.relatedSlugs.slice(0, 4).map((slug) => {
    return {
      name: slug.split('-').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(' '),
      path: `/tools/${calc.category}/${slug}`,
      anchorText: `Explore ${slug.split('-').join(' ')}`,
    }
  })

  return {
    h1: meta.h1 || calc.name,
    intro: `The ${calc.name.toLowerCase()} helps you calculate ${calc.shortDescription.toLowerCase().replace(/\.$/, '')}. Enter your values into the calculator above for instant, verified results without any signup.`,
    howItWorksTitle: `How the ${calc.name.toLowerCase()} works`,
    howItWorksFormula: formula,
    howItWorksRules: [
      explanation,
      'Calculations execute locally in your web browser with zero network latency.',
      'Results update automatically as you adjust any input field or configuration slider.',
    ],
    exampleTitle: 'Example calculation',
    exampleText,
    faqs,
    relatedCalculators: relatedCalculators.length ? relatedCalculators : [
      { name: 'HR Tools Hub', path: '/hr-tools', anchorText: 'Browse all HR and payroll tools' },
      { name: 'Salary Calculators', path: '/categories/salary', anchorText: 'Explore salary and compensation calculators' },
      { name: 'PF & Retirement', path: '/categories/pf-retirement', anchorText: 'Explore PF and retirement tools' },
    ],
    dateModified: '2026-11-28',
  }
}

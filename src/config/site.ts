export const SITE = {
  defaultLocale: 'en-IN',
  currency: 'INR',
  country: 'India',
} as const

export const AD_SLOTS = {
  header: 'peoplekit-header',
  sidebar: 'peoplekit-sidebar',
  sidebarSecondary: 'peoplekit-sidebar-secondary',
  inContent: 'peoplekit-in-content',
  mobileSticky: 'peoplekit-mobile-sticky',
  footer: 'peoplekit-footer',
} as const

export const HILLTOP_AD_SCRIPTS: Partial<Record<keyof typeof AD_SLOTS, string>> = {
  sidebar:
    '//juvenilechoice.com/bhXeV.stdNGLlj0WYPWAc-/deXmy9/u/ZzUalVkNP/TVcA2YOtD/cJ3qNNzlMNtoNzzUYG4aNVz/c/3DNGwv',
  sidebarSecondary:
    '//juvenilechoice.com/bmX/V.s/dLG/lm0-YYW/cR/GeBm-9/u/ZYUFlGk/PTTmcm2gOUDCcW3wOnDzk/tQN/zsYU4nN-zVcf5gM/wM',
}

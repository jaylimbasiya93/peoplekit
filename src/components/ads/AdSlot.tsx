import { useEffect, useRef } from 'react'
import { AD_SLOTS, HILLTOP_AD_SCRIPTS } from '@/config/site'

type AdPlacement = keyof typeof AD_SLOTS

interface AdSlotProps {
  placement: AdPlacement
  className?: string
}

type HilltopScriptElement = HTMLScriptElement & {
  settings?: Record<string, unknown>
}

const placementStyles: Record<AdPlacement, string> = {
  header: 'min-h-[90px] w-full',
  sidebar: 'min-h-[250px] w-full',
  sidebarSecondary: 'min-h-[250px] w-full lg:sticky lg:top-24',
  inContent: 'min-h-[250px] w-full my-8',
  mobileSticky: 'fixed bottom-0 left-0 right-0 z-40 min-h-[50px] md:hidden',
  footer: 'min-h-[90px] w-full mt-8',
}

/** Ad placement slot — mounts live HilltopAds script when configured, otherwise renders placeholder */
export function AdSlot({ placement, className = '' }: AdSlotProps) {
  const slotId = AD_SLOTS[placement]
  const scriptSrc = HILLTOP_AD_SCRIPTS[placement]
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container || !scriptSrc) return

    container.innerHTML = ''
    const script = document.createElement('script') as HilltopScriptElement
    script.settings = {}
    script.src = scriptSrc
    script.async = true
    script.referrerPolicy = 'no-referrer-when-downgrade'
    container.appendChild(script)

    return () => {
      container.innerHTML = ''
    }
  }, [scriptSrc])

  if (scriptSrc) {
    return (
      <aside
        className={`ad-slot flex flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200/70 bg-slate-50/40 p-2 dark:border-slate-700/60 dark:bg-slate-800/20 ${placementStyles[placement]} ${className}`}
        aria-label={`Advertisement ${placement}`}
        data-ad-placement={placement}
        data-ad-slot={slotId}
      >
        <div ref={containerRef} className="flex w-full justify-center" />
      </aside>
    )
  }

  return (
    <aside
      className={`ad-slot flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 dark:border-slate-600 dark:bg-slate-800/30 ${placementStyles[placement]} ${className}`}
      aria-label={`Advertisement ${placement}`}
      data-ad-placement={placement}
      data-ad-slot={slotId}
    >
      <span className="text-xs text-slate-400 uppercase tracking-wider">Ad · {placement}</span>
    </aside>
  )
}

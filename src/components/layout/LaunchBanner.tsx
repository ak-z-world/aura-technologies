import { ArrowRight, Rocket } from 'lucide-react'
import { siteConfig } from '@/config/site'

function MarqueeTrack({ isDuplicate = false }: { isDuplicate?: boolean }) {
  const { scriptenUrl, scriptenLaunch } = siteConfig

  return (
    <div
      className={`flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8 ${
        isDuplicate ? 'motion-reduce:hidden' : ''
      }`}
      aria-hidden={isDuplicate ? true : undefined}
    >
      {/* Launch Badge */}
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#facc15] px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#181e28] shrink-0">
        <Rocket size={11} className="shrink-0" aria-hidden="true" />
        <span>{scriptenLaunch.badge}</span>
      </span>

      {/* Ticker Items */}
      {scriptenLaunch.tickerItems.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-6 sm:gap-8 shrink-0">
          <span className="text-[11px] sm:text-xs font-medium text-white/95 tracking-wide whitespace-nowrap">
            {item}
          </span>
          <span className="h-1 w-1 rounded-full bg-[#facc15]/80 shrink-0" aria-hidden="true" />
        </span>
      ))}

      {/* Direct CTA to Scripten */}
      <a
        href={scriptenUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isDuplicate ? -1 : undefined}
        className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-[#fde047] hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
      >
        <span>{scriptenLaunch.ctaLabel}</span>
        <ArrowRight size={12} aria-hidden="true" />
      </a>

      <span className="h-1 w-1 rounded-full bg-white/30 shrink-0" aria-hidden="true" />
    </div>
  )
}

export default function LaunchBanner() {
  return (
    <div
      role="region"
      aria-label="Scripten Launch Announcement"
      className="marquee-container relative w-full overflow-hidden bg-[#181e28] text-white border-b border-white/10 h-8 sm:h-9 flex items-center"
    >
      {/* Subtle edge gradients for smooth visual fade */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-14 bg-gradient-to-r from-[#181e28] to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-14 bg-gradient-to-l from-[#181e28] to-transparent z-10"
        aria-hidden="true"
      />

      <div className="animate-marquee items-center motion-reduce:overflow-x-auto motion-reduce:px-4">
        <MarqueeTrack />
        <MarqueeTrack isDuplicate />
      </div>
    </div>
  )
}


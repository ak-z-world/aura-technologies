import Link from 'next/link'
import { ArrowRight, Code2, BarChart3, GraduationCap } from 'lucide-react'
import HeroVisual from './HeroVisual'
import {
  Snowfall,
  ChristmasGarland,
  GarlandLightsOverlay,
  ChristmasHeroVisual,
} from '@/components/festive/ChristmasDecor'

const HERO_DOMAIN_LINKS = [
  {
    title: 'Software',
    subtitle: 'Product engineering & custom platforms',
    href: '/software',
    icon: Code2,
  },
  {
    title: 'Marketing',
    subtitle: 'Growth strategies that convert',
    href: '/marketing',
    icon: BarChart3,
  },
  {
    title: 'Academy',
    subtitle: 'Upskilling for the digital future',
    href: '/academy',
    icon: GraduationCap,
  },
]

function TrustEmblem() {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      aria-hidden="true"
      className="h-5 w-6 shrink-0 text-[#d8d1c2]"
    >
      <circle cx="5" cy="6" r="1.4" fill="currentColor" opacity="0.55" />
      <circle cx="11" cy="5" r="1.8" fill="currentColor" opacity="0.7" />
      <circle cx="17" cy="7" r="1.5" fill="currentColor" opacity="0.6" />
      <circle cx="23" cy="10" r="1.3" fill="currentColor" opacity="0.45" />
      <circle cx="6" cy="12" r="1.7" fill="currentColor" opacity="0.65" />
      <circle cx="12" cy="12" r="2.1" fill="currentColor" opacity="0.85" />
      <circle cx="18" cy="13" r="1.6" fill="currentColor" opacity="0.6" />
      <circle cx="8" cy="18" r="1.3" fill="currentColor" opacity="0.5" />
      <circle cx="14" cy="18" r="1.7" fill="currentColor" opacity="0.7" />
      <circle cx="20" cy="19" r="1.2" fill="currentColor" opacity="0.4" />
    </svg>
  )
}

function GoldCapabilityUnderline() {
  return (
    <svg
      viewBox="0 0 260 18"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-1 sm:-bottom-1.5 left-0 w-full h-[10px] sm:h-[13px] md:h-[15px]"
    >
      <path
        d="M2 13 C58 4, 152 2, 258 9"
        stroke="#d5b263"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M16 15.5 C78 8, 165 6.5, 246 11"
        stroke="#e6c97a"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Vertex Loop Introduction"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#fbf9f5_0%,#f9f7f2_60%,#fcfbf8_100%)]"
      style={{ paddingTop: 'var(--header-h, 102px)' }}
    >
      {/* Subtle ambient background glow behind the right 3D visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_76%_56%,rgba(236,223,192,0.28)_0%,rgba(250,248,244,0)_72%)]"
      />

      {/* Inner canvas shares the section's stacking context so mix-blend-multiply dissolves white seamlessly */}
      <div className="relative flex flex-col justify-between min-h-[calc(100svh-var(--header-h,102px))]">
        {/* Top-edge photorealistic pine garland & gold swags (season only) */}
        <ChristmasGarland variant="hero" />
        {/* Separate luminous fairy-light glints above multiply blend */}
        <GarlandLightsOverlay />

        {/* Gentle ambient snowfall & soft golden bokeh specks (season only) */}
        <Snowfall />

        {/* Main Hero Content Grid — zero transform/z-index on right column so mix-blend-multiply blends cleanly into hero bg */}
        <div className="relative flex-1 flex items-center w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 pt-[108px] sm:pt-[122px] md:pt-[134px] lg:pt-[118px] xl:pt-[116px] pb-6 sm:pb-8 lg:pb-6 xl:pb-8">
          <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-6 xl:gap-8 items-center">
            {/* Left Column: Editorial Headline, Supporting Copy, CTAs & Trust Line */}
            <div className="relative z-[3] lg:col-span-6 xl:col-span-6 flex flex-col items-start">
              {/* Eyebrow with thin gold hairline */}
              <div className="mb-3.5 sm:mb-4 lg:mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block w-7 sm:w-8 h-[1.5px] bg-[#d4b265] rounded-full"
                />
                <span className="text-[10.5px] sm:text-[11px] font-medium tracking-[0.2em] uppercase text-[#5c5a55]">
                  VERTEX LOOP PVT LTD
                </span>
              </div>

              {/* Main Editorial Headline — balanced 3-line rhythm on tablet & desktop */}
              <h1 className="font-body font-bold text-[#181c20] text-[clamp(2.05rem,8.4vw,3.1rem)] sm:text-[clamp(2.65rem,5.2vw,3.55rem)] lg:text-[clamp(2.55rem,3.85vw,3.95rem)] leading-[1.09] tracking-[-0.035em] mb-4 sm:mb-5">
                <span className="block">Building software,</span>
                <span className="block sm:whitespace-nowrap">growing products, and</span>
                <span className="block sm:whitespace-nowrap">
                  developing{' '}
                  <span className="relative inline-block font-display italic font-normal text-[#181c20] tracking-[-0.015em] pr-0.5 pb-1">
                    capability.
                    <GoldCapabilityUnderline />
                  </span>
                </span>
              </h1>

              {/* Supporting Copy */}
              <p className="text-[14.5px] sm:text-[16px] lg:text-[16px] xl:text-[17.5px] text-[#4c5158] font-normal leading-[1.6] max-w-[500px] mb-6 sm:mb-7">
                We partner with ambitious brands to design, build, and scale digital products —
                combining engineering excellence, creative marketing, and future-ready learning.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 w-full sm:w-auto">
                <Link
                  href="/software"
                  className="group inline-flex items-center justify-center gap-2.5 min-h-[46px] sm:min-h-[48px] px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#181d21] text-white text-[13.5px] sm:text-[14px] font-medium tracking-[0.01em] shadow-[0_8px_22px_rgba(24,29,33,0.16)] transition-all duration-200 hover:bg-[#2a3138] hover:shadow-[0_12px_28px_rgba(24,29,33,0.22)] hover:-translate-y-0.5"
                >
                  <span>Explore our work</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 min-h-[46px] sm:min-h-[48px] px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-white/85 backdrop-blur-sm border border-[#1a2333]/15 text-[#181d21] text-[13.5px] sm:text-[14px] font-medium tracking-[0.01em] transition-all duration-200 hover:bg-white hover:border-[#1a2333]/30 hover:shadow-[0_6px_18px_rgba(24,29,33,0.06)] hover:-translate-y-0.5"
                >
                  <span>Talk to us</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              {/* Trust line */}
              <div className="mt-6 sm:mt-7 flex items-center gap-3 text-[12.5px] sm:text-[13px] text-[#6b7075] font-normal">
                <TrustEmblem />
                <span>Trusted by teams building what&apos;s next</span>
              </div>
            </div>

            {/* Right Column: Luxury 3D Cubes + Christmas Tree & Gift Visual (no transform wrapper so blend works everywhere) */}
            <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center lg:justify-end">
              <ChristmasHeroVisual fallback={<HeroVisual />} />
            </div>
          </div>
        </div>

        {/* Bottom Quick-Navigation Domain Strip (Software · Marketing · Academy) */}
        <div className="relative z-[3] w-full border-t border-[#1a2333]/[0.07] bg-white/55 backdrop-blur-[6px]">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1a2333]/[0.07]">
              {HERO_DOMAIN_LINKS.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group flex items-center justify-between gap-4 py-3.5 sm:py-4 md:py-4 md:px-6 first:md:pl-0 last:md:pr-0 transition-colors duration-200 hover:bg-[#faf7ef]/60 md:hover:bg-transparent"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(145deg,#faf4e6_0%,#f1e5c8_100%)] border border-[#e3d2a8]/60 text-[#9c7b32] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] transition-transform duration-200 group-hover:scale-105">
                        <Icon size={19} strokeWidth={1.65} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[14.5px] sm:text-[15.5px] font-semibold text-[#1b2025] leading-tight group-hover:text-[#11402a] transition-colors">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[12px] sm:text-[13px] text-[#666b71] leading-snug">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      size={16}
                      strokeWidth={1.5}
                      className="shrink-0 text-[#7d8078] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#11402a]"
                    />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

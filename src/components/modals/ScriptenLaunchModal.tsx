'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import {
  ArrowRight,
  BarChart3,
  Home,
  PlayCircle,
  Rocket,
  Target,
  User,
  X,
  Zap,
} from 'lucide-react'
import { siteConfig } from '@/config/site'

const FEATURE_PILLARS = [
  {
    title: 'Create Content Faster',
    icon: Zap,
    boxClass: 'bg-[#ede9fe] text-[#6d28d9]',
  },
  {
    title: 'Generate More Enquiries',
    icon: Target,
    boxClass: 'bg-[#fef3c7] text-[#111827]',
  },
  {
    title: 'Grow Your Business',
    icon: BarChart3,
    boxClass: 'bg-[#ede9fe] text-[#6d28d9]',
  },
] as const

function ScriptenLaptopPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:max-w-none select-none pt-2 pb-4 lg:py-2">
      {/* Laptop Screen Frame */}
      <div className="relative z-10 mx-auto w-[90%] sm:w-[88%] rounded-t-[16px] border-[5px] sm:border-[6px] border-[#111827] bg-white shadow-[0_22px_45px_rgba(76,29,149,0.18)] overflow-hidden aspect-[16/10.5]">
        {/* Top Browser / App Bar */}
        <div className="flex items-center justify-between px-3 sm:px-4 pt-2.5 pb-2 border-b border-[#ede9fe]/80 bg-[#fcfbff]">
          <div className="relative h-3.5 w-[64px] sm:h-4 sm:w-[74px] shrink-0">
            <Image
              src="/images/scripten-logo.png"
              alt="Scripten"
              fill
              sizes="80px"
              className="object-contain object-left"
            />
          </div>
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e9d5ff]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#fde68a]" />
          </div>
        </div>

        {/* App Dashboard Content */}
        <div className="grid grid-cols-12 h-[calc(100%-30px)] bg-gradient-to-br from-white via-[#faf8ff] to-[#f3efff]">
          {/* Left Mini Sidebar */}
          <div className="col-span-4 border-r border-[#ede9fe]/70 p-2 sm:p-2.5 flex flex-col gap-2 bg-white/75">
            <div className="flex items-center gap-1.5 rounded-md bg-[#ede9fe] px-2 py-1.5">
              <Home size={11} className="text-[#6d28d9] shrink-0" aria-hidden="true" />
              <span className="h-1.5 w-full rounded-full bg-[#a78bfa]/70" />
            </div>
            {[0, 1, 2].map((row) => (
              <div key={row} className="flex items-center gap-1.5 px-2 py-1">
                <User size={10} className="text-[#9ca3af] shrink-0" aria-hidden="true" />
                <span className="h-1.5 w-4/5 rounded-full bg-[#e5e7eb]" />
              </div>
            ))}
          </div>

          {/* Right Main Workspace */}
          <div className="col-span-8 p-2.5 sm:p-3.5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] sm:text-[13px] font-bold text-[#111827] leading-[1.2] tracking-tight">
                Create. Publish.
                <br />
                Generate Enquiries.
              </p>
            </div>

            <div className="grid grid-cols-12 gap-2 items-end pt-2">
              {/* Text lines card */}
              <div className="col-span-6 space-y-1.5 pb-1">
                <span className="block h-1.5 w-full rounded-full bg-[#e5e7eb]" />
                <span className="block h-1.5 w-4/5 rounded-full bg-[#e5e7eb]" />
                <span className="block h-1.5 w-3/5 rounded-full bg-[#ede9fe]" />
              </div>

              {/* Yellow Mini Growth Chart */}
              <div className="col-span-6 rounded-xl bg-gradient-to-br from-[#fef9c3] to-[#fef08a]/85 p-2 border border-[#fde047]/40 shadow-xs">
                <div className="flex items-end justify-between gap-1 h-9 sm:h-11">
                  <span className="w-1/4 h-[35%] rounded-t-sm bg-[#c4b5fd]" />
                  <span className="w-1/4 h-[55%] rounded-t-sm bg-[#a78bfa]" />
                  <span className="w-1/4 h-[75%] rounded-t-sm bg-[#8b5cf6]" />
                  <span className="w-1/4 h-full rounded-t-sm bg-[#7c3aed]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Laptop Base */}
      <div className="relative z-10 mx-auto w-[98%] h-2.5 sm:h-3 rounded-b-xl bg-gradient-to-b from-[#e2e8f0] via-[#f8fafc] to-[#94a3b8] shadow-[0_8px_18px_rgba(15,23,42,0.14)]">
        <div className="mx-auto w-14 sm:w-16 h-1 rounded-b-md bg-[#cbd5e1]" />
      </div>

      {/* Isometric Lavender Pedestal */}
      <div
        className="mx-auto -mt-1 w-[84%] h-7 sm:h-9 rounded-2xl bg-gradient-to-r from-[#ede9fe] via-[#ddd6fe] to-[#e9d5ff] border border-white/70 shadow-[0_14px_30px_rgba(124,58,237,0.12)]"
        aria-hidden="true"
      />
    </div>
  )
}

export default function ScriptenLaunchModal() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const hasAutoOpenedRef = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || hasAutoOpenedRef.current) return

    hasAutoOpenedRef.current = true
    if (!dialog.open) {
      dialog.showModal()
    }
  }, [])

  // Fallback light-dismiss for browsers without <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if ('closedBy' in HTMLDialogElement.prototype) return

    const isOutsideDialog = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect()
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutsideDialog(e)
    }
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutsideDialog(e)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', handlePointerDown)
    dialog.addEventListener('pointerup', handlePointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown)
      dialog.removeEventListener('pointerup', handlePointerUp)
    }
  }, [])

  const handleClose = () => {
    const dialog = dialogRef.current
    if (dialog?.open) {
      dialog.close()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="scripten-launch-title"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = ''
        }
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="scripten-dialog w-full"
    >
      <div className="relative w-full overflow-hidden">
        {/* Ambient Lavender Arch & Glow Background */}
        <div
          className="pointer-events-none absolute -right-16 -bottom-16 w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full bg-gradient-to-tl from-[#ddd6fe]/75 via-[#ede9fe]/55 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_75%,rgba(221,214,254,0.38)_0%,transparent_62%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 p-5 sm:p-8 lg:p-10">
          {/* Top Header: Brand Logo + Close Button */}
          <div className="flex items-center justify-between gap-4 mb-5 sm:mb-7">
            <div className="relative h-7 w-32 sm:h-8 sm:w-40">
              <Image
                src="/logo.png"
                alt="Vertex Loop Pvt Ltd"
                fill
                sizes="(max-width: 640px) 128px, 160px"
                className="object-contain object-left"
              />
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close Scripten launch announcement"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#4b5563] hover:text-[#111827] hover:bg-[#111827]/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] cursor-pointer"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-6 items-center">
            {/* Left Column: Launch Copy & Actions */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Product Launch Pill */}
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-[#fef9c3]/90 border border-[#fde047]/60 px-3.5 py-1.5 mb-4 sm:mb-5">
                <Rocket size={13} className="text-[#111827] shrink-0" aria-hidden="true" />
                <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.12em] uppercase text-[#111827]">
                  {siteConfig.scriptenLaunch.badge}
                </span>
                <span className="text-[#a16207]/50 text-xs" aria-hidden="true">
                  •
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono font-semibold tracking-wide text-[#854d0e]">
                  Launching {siteConfig.scriptenLaunch.dateLabel}
                </span>
              </div>

              {/* Headline */}
              <h1
                id="scripten-launch-title"
                className="font-sans text-[32px] sm:text-[42px] md:text-[46px] font-extrabold text-[#111827] leading-[1.08] tracking-[-0.03em] mb-4"
              >
                <span className="relative inline-block">
                  Introducing
                  {/* Accent Spark Lines */}
                  <svg
                    viewBox="0 0 28 28"
                    className="hidden sm:block absolute -top-2.5 -right-7 w-6 h-6 text-[#7c3aed]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 12L10 4M13 15L22 10M15 21L24 20"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <br />
                <span className="inline-block mt-1 px-3.5 py-0.5 rounded-xl bg-[#fde047] italic font-extrabold text-[#111827] -rotate-1 shadow-[0_2px_0_rgba(234,179,8,0.35)]">
                  Scripten
                </span>
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-[15px] text-[#4b5563] font-normal leading-relaxed max-w-md mb-6">
                Create compelling content, attract the right audience, and turn it into real
                business enquiries with AI.
              </p>

              {/* 3 Key Value Pillars */}
              <div className="w-full grid grid-cols-1 min-[400px]:grid-cols-3 gap-3 min-[400px]:gap-0 min-[400px]:divide-x min-[400px]:divide-[#1a2333]/10 mb-7">
                {FEATURE_PILLARS.map((pillar, index) => {
                  const Icon = pillar.icon
                  return (
                    <div
                      key={pillar.title}
                      className={`flex min-[400px]:flex-col items-center min-[400px]:items-start gap-3 min-[400px]:gap-2.5 ${
                        index === 0
                          ? 'min-[400px]:pr-3'
                          : index === 1
                            ? 'min-[400px]:px-3.5'
                            : 'min-[400px]:pl-3.5'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${pillar.boxClass}`}
                      >
                        <Icon size={17} aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#111827] leading-snug">
                        {pillar.title}
                      </span>
                    </div>
                  )
                })}
              </div>

              {/* Action Buttons */}
              <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={siteConfig.scriptenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  autoFocus
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#111827] text-white text-sm font-semibold tracking-wide transition-all duration-200 hover:bg-[#1e293b] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] focus-visible:ring-offset-2"
                >
                  <span>Try Scripten Now</span>
                  <ArrowRight size={15} className="text-[#facc15]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Scripten Laptop Preview */}
            <div className="lg:col-span-5">
              <ScriptenLaptopPreview />
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}


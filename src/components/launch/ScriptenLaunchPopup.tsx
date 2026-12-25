'use client'

/**
 * Scripten launch popup — vertexloop.in
 * -------------------------------------
 * Rebuilt to match the site's design system (light theme, font-display,
 * charcoal CTA, rounded-3xl card). Fully responsive: two columns on
 * desktop, stacked on mobile.
 *
 * Behaviour:
 * - Shows once per browser session (sessionStorage), after a short delay.
 * - Badge reads "Launching 25th Dec 2026" before launch, "Now Live" after.
 * - Stops showing entirely after 2 Jan 2027 — safe to leave mounted.
 * - Closes on X, backdrop click, or Escape. Locks body scroll while open.
 *
 * Mount once in src/app/layout.tsx (next to <ChatbotWidget />):
 *   import ScriptenLaunchPopup from '@/components/launch/ScriptenLaunchPopup'
 *   <ScriptenLaunchPopup />
 * Remove any older launch-popup component/mount so only this one runs.
 */

import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, Rocket, Target, TrendingUp, X, Zap } from 'lucide-react'

const LAUNCH_DATE = new Date('2026-12-25T00:00:00+05:30')
const HIDE_AFTER = new Date('2027-01-03T00:00:00+05:30')
const SESSION_KEY = 'scripten-launch-popup-seen'
const SCRIPTEN_URL = 'https://scripten.vertexloop.in'

const FEATURES = [
  { icon: Zap, label: 'Create Content Faster' },
  { icon: Target, label: 'Generate More Enquiries' },
  { icon: TrendingUp, label: 'Grow Your Business' },
]

export default function ScriptenLaunchPopup() {
  const [open, setOpen] = useState(false)
  const [isLive, setIsLive] = useState(false)

  const close = useCallback(() => {
    setOpen(false)
    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      /* storage unavailable — popup simply closes */
    }
  }, [])

  useEffect(() => {
    const now = new Date()
    if (now >= HIDE_AFTER) return
    setIsLive(now >= LAUNCH_DATE)
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return
    } catch {
      /* ignore */
    }
    const timer = setTimeout(() => setOpen(true), 900)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, close])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Introducing Scripten"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close launch announcement"
        onClick={close}
        className="absolute inset-0 h-full w-full cursor-default bg-[#111827]/55 backdrop-blur-sm"
      />

      {/* Card */}
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-[0_24px_70px_rgba(17,24,39,0.28)] border border-[#1a2333]/8">
        {/* soft lavender wash, right side */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-l from-[#f1eafd] via-[#f7f3fe] to-transparent md:block"
        />

        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-[#4b5563] border border-[#1a2333]/10 transition-colors hover:bg-white hover:text-[#111827]"
        >
          <X size={17} />
        </button>

        <div className="relative grid grid-cols-1 items-center gap-8 p-7 sm:p-10 md:grid-cols-2 md:gap-10 lg:p-12">
          {/* Left: copy */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f3d97b] bg-[#fdf6d8] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7a5c00]">
              <Rocket size={13} />
              Product Launch · {isLive ? 'Now Live' : 'Launching 25th Dec 2026'}
            </span>

            <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#111827] sm:text-5xl">
              Introducing
              <br />
              <span className="mt-1 inline-block -rotate-1 rounded-lg bg-[#fde047] px-3 py-0.5 italic">
                Scripten
              </span>
            </h2>

            <p className="mt-5 max-w-md text-[15px] font-light leading-relaxed text-[#4b5563] sm:text-base">
              Create compelling content, attract the right audience, and turn it
              into real business enquiries with AI.
            </p>

            <ul className="mt-7 grid grid-cols-3 gap-3 sm:gap-4">
              {FEATURES.map(({ icon: Icon, label }) => (
                <li key={label} className="flex flex-col items-start gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1eafd] text-[#7c3aed]">
                    <Icon size={18} />
                  </span>
                  <span className="text-[12px] font-semibold leading-snug text-[#111827] sm:text-[13px]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={SCRIPTEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#181e28] px-7 py-3.5 text-sm font-medium tracking-wide text-white ring-2 ring-[#7c3aed]/70 ring-offset-2 transition-all duration-200 hover:bg-[#2c3545] hover:shadow-md hover:-translate-y-0.5"
            >
              Try Scripten Now
              <ArrowRight size={15} />
            </a>
          </div>

          {/* Right: product visual (pure CSS, no image dependency) */}
          <div aria-hidden="true" className="relative mx-auto w-full max-w-[420px]">
            <div className="rounded-2xl border-[6px] border-[#181e28] bg-white shadow-[0_18px_45px_rgba(124,58,237,0.18)]">
              {/* window bar */}
              <div className="flex items-center justify-between border-b border-[#1a2333]/8 px-4 py-2.5">
                <span className="flex items-center gap-1.5 text-[13px] font-semibold text-[#111827]">
                  <Zap size={14} className="text-[#eab308]" fill="#eab308" />
                  Scripten
                </span>
                <span className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#e5e7eb]" />
                  <span className="h-2 w-2 rounded-full bg-[#fde047]" />
                </span>
              </div>
              {/* app body */}
              <div className="flex">
                {/* sidebar */}
                <div className="flex w-[34%] flex-col gap-2.5 border-r border-[#1a2333]/6 bg-[#faf9f5] p-3.5">
                  <span className="h-6 rounded-md bg-[#ddd0fb]" />
                  <span className="h-2.5 w-4/5 rounded bg-[#e5e7eb]" />
                  <span className="h-2.5 w-3/5 rounded bg-[#e5e7eb]" />
                  <span className="h-2.5 w-4/5 rounded bg-[#e5e7eb]" />
                  <span className="h-2.5 w-2/5 rounded bg-[#e5e7eb]" />
                </div>
                {/* main pane */}
                <div className="flex-1 p-4">
                  <p className="text-[15px] font-bold leading-snug text-[#111827]">
                    Create. Publish.
                    <br />
                    Generate Enquiries.
                  </p>
                  <div className="mt-4 space-y-2">
                    <span className="block h-2.5 w-full rounded bg-[#eef0f3]" />
                    <span className="block h-2.5 w-5/6 rounded bg-[#eef0f3]" />
                    <span className="block h-2.5 w-3/5 rounded bg-[#eef0f3]" />
                  </div>
                  {/* enquiry chart */}
                  <div className="mt-5 flex items-end justify-end gap-1.5">
                    {[14, 22, 32, 44].map((h, i) => (
                      <span
                        key={i}
                        className="w-6 rounded-t-md bg-gradient-to-t from-[#7c3aed] to-[#a78bfa]"
                        style={{ height: `${h}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* laptop base */}
            <div className="mx-auto h-2.5 w-[108%] -translate-x-[4%] rounded-b-2xl bg-gradient-to-b from-[#d7dbe2] to-[#b9c0cb]" />
            <div
              aria-hidden="true"
              className="absolute -bottom-6 left-1/2 -z-10 h-10 w-4/5 -translate-x-1/2 rounded-full bg-[#7c3aed]/15 blur-xl"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

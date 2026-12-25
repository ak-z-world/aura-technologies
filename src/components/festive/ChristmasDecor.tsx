'use client'

/**
 * Christmas decoration layer for vertexloop.in
 * --------------------------------------------
 * Self-contained festive UI layer. Every seasonal piece renders automatically
 * during 20 Dec – 1 Jan and removes itself cleanly outside the season.
 * Preview any time of year by appending ?christmas=1 to the URL.
 *
 * To remove permanently: delete this folder and the marked Christmas imports
 * in Navbar / Footer / HeroSection / FinalCtaSection / ChatbotTrigger.
 */

import { useEffect, useId, useRef, useSyncExternalStore } from 'react'
import Image from 'next/image'

export function isChristmasSeason(now = new Date()): boolean {
  const month = now.getMonth() // 0 = Jan, 11 = Dec
  const day = now.getDate()
  return (month === 11 && day >= 20) || (month === 0 && day <= 1)
}

const emptySubscribe = () => () => {}

function getClientChristmasSnapshot(): boolean {
  const preview = new URLSearchParams(window.location.search).has('christmas')
  return preview || isChristmasSeason()
}

function getServerChristmasSnapshot(): boolean {
  return false
}

/**
 * Hydration-safe season check using React 19's useSyncExternalStore so SSR
 * never mismatches and there is no synchronous setState inside an effect.
 */
export function useChristmasSeason(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    getClientChristmasSnapshot,
    getServerChristmasSnapshot
  )
}

const PINE = '#13472c'
const PINE_DEEP = '#0c331f'
const GOLD = '#c9a24b'
const GOLD_SOFT = '#e8c973'

/* ------------------------------------------------------------------ */
/* Plush Santa hat — sits on the navbar logo and chatbot robot        */
/* ------------------------------------------------------------------ */
export function SantaHat({ className = '' }: { className?: string }) {
  const active = useChristmasSeason()
  const uid = useId().replace(/:/g, '')
  if (!active) return null
  const velvetId = `santa-velvet-${uid}`
  const furId = `santa-fur-${uid}`
  const pomId = `santa-pom-${uid}`
  return (
    <svg
      viewBox="0 0 72 56"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.18)] ${className}`}
    >
      <defs>
        <linearGradient id={velvetId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#e53935" />
          <stop offset="55%" stopColor="#c62828" />
          <stop offset="100%" stopColor="#8e1b1b" />
        </linearGradient>
        <linearGradient id={furId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#ece8e0" />
        </linearGradient>
        <radialGradient id={pomId} cx="38%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="78%" stopColor="#f3f0e8" />
          <stop offset="100%" stopColor="#ddd7cb" />
        </radialGradient>
      </defs>
      {/* Main velvet cap */}
      <path
        d="M9 40 C12 20 26 6 47 7 C57 8 63 16 61 24 C59 29 53 29 49 25 C40 16 32 27 32 40 Z"
        fill={`url(#${velvetId})`}
      />
      {/* Subtle inner fold shadow */}
      <path
        d="M28 24 C34 15 44 12 52 17"
        fill="none"
        stroke="#7f1d1d"
        strokeOpacity="0.35"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Specular highlight on cap */}
      <path
        d="M17 31 C21 19 30 12 41 11"
        fill="none"
        stroke="#ff8a80"
        strokeOpacity="0.45"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Fluffy pom-pom */}
      <circle cx="60" cy="27" r="7.5" fill={`url(#${pomId})`} />
      {/* Fluffy white brim */}
      <rect x="4" y="36" width="38" height="12" rx="6" fill={`url(#${furId})`} />
      <rect x="4" y="36" width="38" height="4" rx="2" fill="#ffffff" opacity="0.8" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Announcement bar — top edge of the fixed navbar                     */
/* ------------------------------------------------------------------ */
function FourPointStar({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      <path d="M8 0.5 C8.4 4.8 11.2 7.6 15.5 8 C11.2 8.4 8.4 11.2 8 15.5 C7.6 11.2 4.8 8.4 0.5 8 C4.8 7.6 7.6 4.8 8 0.5 Z" />
    </svg>
  )
}

export function ChristmasBar() {
  const active = useChristmasSeason()
  if (!active) return null
  return (
    <div
      className="relative w-full overflow-hidden px-3 py-2 sm:px-6 sm:py-2.5 text-center"
      style={{
        background: `linear-gradient(90deg, ${PINE_DEEP} 0%, ${PINE} 32%, #195836 50%, ${PINE} 68%, ${PINE_DEEP} 100%)`,
      }}
      role="note"
      aria-label="Season's greetings from Vertex Loop"
    >
      {/* Subtle warm radial sheen in center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(232,201,115,0.14)_0%,transparent_65%)]"
      />
      <p
        className="relative flex items-center justify-center gap-x-1.5 sm:gap-x-2.5 text-[10px] min-[400px]:text-[11px] sm:text-[12.5px] md:text-[13px] font-medium tracking-[0.015em] leading-snug whitespace-nowrap"
        style={{ color: GOLD_SOFT }}
      >
        <FourPointStar className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 festive-twinkle" />
        <span className="truncate">
          Merry Christmas &amp; Happy New Year — from Team Vertex Loop
        </span>
        <FourPointStar className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 festive-twinkle [animation-delay:0.9s]" />
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Garland hangings below the navbar — approved design                  */
/* Delicate gold-thread swags, pine sprigs at the joints, hanging      */
/* green/gold baubles, warm fairy lights. Pure inline SVG: seamless   */
/* at every width (320px → 4K), no image files, no tiling seams.       */
/* ------------------------------------------------------------------ */
function GarlandSvg() {
  const swags = [0, 1, 2, 3, 4, 5]
  const baubleColors = [GOLD, PINE, GOLD_SOFT, PINE, GOLD, '#b91c1c']
  return (
    <svg
      viewBox="0 0 1440 76"
      preserveAspectRatio="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      {swags.map((i) => {
        const x = i * 240
        return (
          <g key={i}>
            {/* delicate gold thread swags */}
            <path
              d={`M ${x} 2 Q ${x + 120} 52 ${x + 240} 2`}
              fill="none"
              stroke={GOLD}
              strokeWidth="1.3"
              opacity="0.85"
            />
            <path
              d={`M ${x} 2 Q ${x + 120} 38 ${x + 240} 2`}
              fill="none"
              stroke={GOLD_SOFT}
              strokeWidth="1"
              opacity="0.6"
            />
            {/* pine sprig at each swag joint */}
            <g stroke={PINE} strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
              <line x1={x} y1={2} x2={x - 16} y2={14} />
              <line x1={x} y1={2} x2={x - 6} y2={18} />
              <line x1={x} y1={2} x2={x + 8} y2={16} />
              <line x1={x} y1={2} x2={x + 18} y2={10} />
            </g>
            {/* hanging bauble at the swag's lowest point */}
            <line x1={x + 120} y1={27} x2={x + 120} y2={44} stroke={GOLD} strokeWidth="1.1" />
            <circle cx={x + 120} cy={54} r={9.5} fill={baubleColors[i]} />
            <circle cx={x + 116.5} cy={50.5} r={2.6} fill="#ffffff" opacity="0.75" />
            {/* smaller side baubles on threads */}
            <line x1={x + 52} y1={16} x2={x + 52} y2={30} stroke={GOLD} strokeWidth="1" />
            <circle cx={x + 52} cy={36} r={5.5} fill={baubleColors[(i + 2) % 6]} />
            <line x1={x + 188} y1={16} x2={x + 188} y2={30} stroke={GOLD} strokeWidth="1" />
            <circle cx={x + 188} cy={36} r={5.5} fill={baubleColors[(i + 4) % 6]} />
            {/* warm fairy-light dots along the thread */}
            {[30, 80, 160, 210].map((offset, j) => (
              <circle
                key={j}
                cx={x + offset}
                cy={offset === 30 || offset === 210 ? 12 : 21}
                r={2.6}
                fill={GOLD_SOFT}
                className="festive-twinkle"
                style={{ animationDelay: `${(i * 4 + j) * 0.35}s` }}
              />
            ))}
          </g>
        )
      })}
    </svg>
  )
}

export function ChristmasGarland({
  variant = 'hero',
  className = '',
}: {
  variant?: 'hero' | 'navbar'
  className?: string
}) {
  const active = useChristmasSeason()
  if (!active) return null

  if (variant === 'navbar') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 right-0 top-full h-[52px] sm:h-[64px] lg:h-[76px] overflow-hidden transition-opacity duration-300 ${className}`}
      >
        <GarlandSvg />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-[52px] sm:h-[64px] lg:h-[76px] w-full overflow-hidden select-none ${className}`}
    >
      <GarlandSvg />
    </div>
  )
}

/* Fairy lights are built into the garland SVG above; kept as a no-op
   so existing imports keep working without touching HeroSection. */
export function GarlandLightsOverlay() {
  return null
}
/* ------------------------------------------------------------------ */
/* Luxury ambient snowfall + subtle golden bokeh dust — hero section   */
/* ------------------------------------------------------------------ */
export function Snowfall() {
  const active = useChristmasSeason()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    type Flake = {
      x: number
      y: number
      r: number
      speed: number
      drift: number
      phase: number
      angle: number
      spin: number
      kind: 'crystal' | 'dot' | 'gold'
      alpha: number
    }
    let flakes: Flake[] = []

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      width = parent.clientWidth
      height = parent.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = width < 640 ? 28 : width < 1024 ? 46 : 64
      flakes = Array.from({ length: count }, (_, i) => {
        const mod = i % 5
        const kind: Flake['kind'] =
          mod === 0 ? 'crystal' : mod === 1 ? 'gold' : 'dot'
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r:
            kind === 'crystal'
              ? 6 + Math.random() * 8
              : kind === 'gold'
                ? 1.1 + Math.random() * 1.9
                : 1.5 + Math.random() * 2.5,
          speed: 0.18 + Math.random() * 0.42,
          drift: 0.18 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          angle: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.0025,
          kind,
          alpha:
            kind === 'crystal'
              ? 0.48 + Math.random() * 0.3
              : kind === 'gold'
                ? 0.25 + Math.random() * 0.28
                : 0.5 + Math.random() * 0.35,
        }
      })
    }

    let tick = 0
    const draw = () => {
      tick += 0.006
      ctx.clearRect(0, 0, width, height)
      ctx.lineCap = 'round'
      for (const flake of flakes) {
        flake.y += flake.speed
        flake.x += Math.sin(tick * 2 + flake.phase) * flake.drift * 0.35
        flake.angle += flake.spin
        if (flake.y > height + 18) {
          flake.y = -18
          flake.x = Math.random() * width
        }
        if (flake.x > width + 18) flake.x = -18
        if (flake.x < -18) flake.x = width + 18

        if (flake.kind === 'crystal') {
          ctx.save()
          ctx.translate(flake.x, flake.y)
          ctx.rotate(flake.angle)
          ctx.strokeStyle = `rgba(255,255,255,${flake.alpha})`
          ctx.shadowColor = 'rgba(202, 198, 186, 0.5)'
          ctx.shadowBlur = 2
          ctx.lineWidth = 1.25
          ctx.beginPath()
          for (let arm = 0; arm < 6; arm++) {
            const a = (arm * Math.PI) / 3
            const ex = Math.cos(a) * flake.r
            const ey = Math.sin(a) * flake.r
            ctx.moveTo(0, 0)
            ctx.lineTo(ex, ey)
            const bx = Math.cos(a) * flake.r * 0.56
            const by = Math.sin(a) * flake.r * 0.56
            ctx.moveTo(bx, by)
            ctx.lineTo(
              bx + Math.cos(a + 0.72) * flake.r * 0.3,
              by + Math.sin(a + 0.72) * flake.r * 0.3
            )
            ctx.moveTo(bx, by)
            ctx.lineTo(
              bx + Math.cos(a - 0.72) * flake.r * 0.3,
              by + Math.sin(a - 0.72) * flake.r * 0.3
            )
          }
          ctx.stroke()
          ctx.restore()
        } else if (flake.kind === 'gold') {
          ctx.beginPath()
          ctx.fillStyle = `rgba(208, 173, 92, ${flake.alpha})`
          ctx.shadowColor = 'rgba(232, 201, 115, 0.35)'
          ctx.shadowBlur = 3
          ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`
          ctx.shadowColor = 'rgba(185, 181, 170, 0.45)'
          ctx.shadowBlur = 2
          ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [active])

  if (!active) return null
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    />
  )
}

/* ------------------------------------------------------------------ */
/* Luxury 3D Christmas hero illustration (cubes + tree + gift box)     */
/* ------------------------------------------------------------------ */
export function ChristmasHeroVisual({
  fallback,
}: {
  fallback?: React.ReactNode
}) {
  const active = useChristmasSeason()
  if (!active) return fallback ? <>{fallback}</> : null

  return (
    <div className="relative mx-auto w-full max-w-[460px] sm:max-w-[540px] md:max-w-[580px] lg:max-w-none select-none mix-blend-multiply">
      <div className="relative w-full aspect-[4/3]">
        <Image
          src="/images/christmas-hero-visual.webp"
          alt="Vertex Loop sculptural 3D cubes representing software, marketing, and academy beside a lit miniature Christmas tree and gold-ribbon gift box"
          fill
          preload
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 78vw, (max-width: 1536px) 52vw, 760px"
          className="object-contain object-center"
        />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Christmas tree — kept as reusable seasonal export                   */
/* ------------------------------------------------------------------ */
export function ChristmasTree({ className = '' }: { className?: string }) {
  const active = useChristmasSeason()
  if (!active) return null
  return (
    <svg
      viewBox="0 0 120 150"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M60 2 L63.5 11 L73 11.5 L65.5 17.5 L68 27 L60 21.5 L52 27 L54.5 17.5 L47 11.5 L56.5 11 Z"
        fill={GOLD}
      />
      <path d="M60 18 L84 58 L36 58 Z" fill={PINE} />
      <path d="M60 42 L94 90 L26 90 Z" fill="#166534" />
      <path d="M60 68 L104 122 L16 122 Z" fill={PINE} />
      <rect x="54" y="122" width="12" height="10" fill="#7c4a21" />
      <path d="M44 132 L76 132 L71 146 L49 146 Z" fill={GOLD} />
      <g>
        <rect x="82" y="126" width="30" height="22" rx="2" fill="#ffffff" stroke="#e8e2d8" />
        <rect x="80" y="120" width="34" height="8" rx="2" fill="#faf6ee" stroke="#e8e2d8" />
        <rect x="94" y="120" width="6" height="28" fill={GOLD} />
        <path
          d="M97 120 C90 110 82 114 84 119 C86 123 93 122 97 120 C101 122 108 123 110 119 C112 114 104 110 97 120 Z"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.4"
        />
      </g>
      <path d="M42 52 Q60 62 78 52" fill="none" stroke={GOLD_SOFT} strokeWidth="1.6" />
      <path d="M34 82 Q60 94 86 82" fill="none" stroke={GOLD_SOFT} strokeWidth="1.6" />
      <path d="M26 112 Q60 126 94 112" fill="none" stroke={GOLD_SOFT} strokeWidth="1.6" />
      {[
        [60, 44], [50, 56], [71, 56], [44, 80], [60, 76], [77, 80],
        [38, 106], [55, 102], [72, 106], [86, 112], [60, 116],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={3.4} fill={i % 3 === 2 ? '#b91c1c' : GOLD} />
          <circle cx={cx - 1} cy={cy - 1} r={1} fill="#ffffff" opacity="0.7" />
        </g>
      ))}
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Footer light string + greeting line                                 */
/* ------------------------------------------------------------------ */
export function FooterLights() {
  const active = useChristmasSeason()
  if (!active) return null
  const colors = [GOLD_SOFT, '#ffffff', GOLD, '#86efac']
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-5 w-full overflow-hidden">
      <svg viewBox="0 0 1440 20" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M0 2 Q 180 18 360 4 T 720 4 T 1080 4 T 1440 4"
          fill="none"
          stroke={PINE}
          strokeWidth="1.2"
          opacity="0.5"
        />
        {Array.from({ length: 36 }, (_, i) => (
          <circle
            key={i}
            cx={20 + i * 40}
            cy={i % 2 === 0 ? 8 : 12}
            r={2.6}
            fill={colors[i % colors.length]}
            className="festive-twinkle"
            style={{ animationDelay: `${i * 0.22}s` }}
          />
        ))}
      </svg>
    </div>
  )
}

export function ChristmasFooterNote() {
  const active = useChristmasSeason()
  if (!active) return null
  return (
    <p className="text-[11px] font-medium tracking-wide" style={{ color: PINE }}>
      ✦ Merry Christmas &amp; Happy New Year ✦
    </p>
  )
}

/* ------------------------------------------------------------------ */
/* Festive line for the final CTA                                      */
/* ------------------------------------------------------------------ */
export function ChristmasCtaLine() {
  const active = useChristmasSeason()
  if (!active) return null
  return (
    <p
      className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-medium"
      style={{ backgroundColor: '#eef6f0', color: PINE }}
    >
      <span aria-hidden="true">🎄</span>
      Start the new year with a team that builds.
    </p>
  )
}

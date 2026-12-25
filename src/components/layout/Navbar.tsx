'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowRight } from 'lucide-react'
import { ChristmasBar, ChristmasGarland, SantaHat } from '@/components/festive/ChristmasDecor'

const NAV_ITEMS = [
  { label: 'Software', href: '/software' },
  { label: 'Marketing', href: '/marketing' },
  { label: 'Academy', href: '/academy' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Keep --header-h synced so HeroSection garland sits pixel-flush beneath the navbar at every breakpoint/zoom
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const updateHeight = () => {
      document.documentElement.style.setProperty(
        '--header-h',
        `${Math.round(el.getBoundingClientRect().height)}px`
      )
    }
    updateHeight()
    const observer = new ResizeObserver(updateHeight)
    observer.observe(el)
    window.addEventListener('resize', updateHeight, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateHeight)
    }
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = ''
      return
    }
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileMenuOpen])

  const ctaHref = pathname?.startsWith('/academy') ? '#courses' : '/contact'
  const ctaLabel = pathname?.startsWith('/academy') ? 'Explore Courses' : 'Talk to us'

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_8px_rgba(17,24,39,0.06)] border-b border-[#1a2333]/8'
          : 'bg-white border-b border-[#1a2333]/[0.06]'
      }`}
    >
      {/* Christmas announcement bar (season only, auto-hides) */}
      <ChristmasBar />

      <div
        className={`max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 flex items-center justify-between gap-4 transition-[padding] duration-300 ${
          isScrolled ? 'py-3' : 'py-3.5 sm:py-4'
        }`}
      >
        {/* Left: Brand Logo + Festive Santa Hat */}
        <Link
          href="/"
          className="flex items-center shrink-0 transition-opacity hover:opacity-90"
          aria-label="Vertex Loop Pvt Ltd Homepage"
        >
          <div className="relative h-8 sm:h-9 md:h-10 w-[148px] sm:w-[172px] md:w-[196px]">
            <Image
              src="/logo.png"
              alt="Vertex Loop Pvt Ltd"
              fill
              preload
              sizes="(max-width: 640px) 148px, (max-width: 768px) 172px, 196px"
              className="object-contain object-left"
            />
            {/* Plush Santa hat perched snugly on the orange triangle icon */}
            <SantaHat className="absolute -top-[6px] sm:-top-[6px] md:-top-[7px] left-[0px] sm:left-[1px] w-[24px] sm:w-[28px] md:w-[31px] -rotate-[20deg] z-10" />
          </div>
        </Link>

        {/* Right: Desktop Navigation Links + Pill CTA (grouped cleanly like design) */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 xl:gap-9">
          <nav
            className="flex items-center gap-6 lg:gap-8 text-[14px] font-medium"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href))
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative py-1 whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-[#111827] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#111827] after:rounded-full'
                      : 'text-[#374151] hover:text-[#111827]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <Link
            href={ctaHref}
            className="group inline-flex items-center gap-2 px-5 lg:px-6 py-2.5 rounded-full bg-[#181d21] text-white text-[13.5px] font-medium tracking-[0.01em] whitespace-nowrap transition-all duration-200 hover:bg-[#2a3138] hover:shadow-[0_6px_20px_rgba(24,29,33,0.18)] hover:-translate-y-0.5"
          >
            <span>{ctaLabel}</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#181d21] hover:bg-[#f3f2ee] transition-colors"
          aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute inset-x-0 top-full bg-white/98 backdrop-blur-md border-b border-[#1a2333]/10 shadow-[0_20px_50px_rgba(17,24,39,0.12)] px-5 sm:px-6 py-5 max-h-[calc(100dvh-var(--header-h,96px))] overflow-y-auto">
          <nav className="flex flex-col" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href))
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between min-h-[48px] text-[15px] border-b border-[#1a2333]/[0.06] transition-colors ${
                    isActive
                      ? 'font-semibold text-[#11402a]'
                      : 'font-medium text-[#1f2937] hover:text-[#11402a]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight size={15} className="text-[#9ca3af]" />
                </Link>
              )
            })}
            <div className="pt-5">
              <Link
                href={ctaHref}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#181d21] text-white text-sm font-medium tracking-wide transition-colors hover:bg-[#2a3138]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </nav>
        </div>
      )}

      {/* Subtle top-edge garland on non-home pages (fades away on scroll so text stays clean) */}
      {!isHome && (
        <ChristmasGarland
          variant="navbar"
          className={isScrolled ? 'opacity-0' : 'opacity-100'}
        />
      )}
    </header>
  )
}

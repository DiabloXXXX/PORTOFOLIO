"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"

const NAV_ITEMS = [
  { id: "top", href: "#top", label: "Home" },
  { id: "about", href: "#about", label: "About" },
  { id: "experience", href: "#experience", label: "Experience" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "skills", href: "#skills", label: "Skills" },
]

export function LiquidGlassNav() {
  const [activeId, setActiveId] = useState("top")
  const [mobileOpen, setMobileOpen] = useState(false)
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false })
  const listRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  // Track active section with IntersectionObserver (zero scroll-listener jank)
  useEffect(() => {
    const ids = NAV_ITEMS.map((i) => i.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    )

    elements.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Position the sliding liquid-glass active pill
  useEffect(() => {
    const update = () => {
      const container = listRef.current
      const activeEl = itemRefs.current[activeId]
      if (!container || !activeEl) return
      const cRect = container.getBoundingClientRect()
      const aRect = activeEl.getBoundingClientRect()
      setIndicator({
        left: aRect.left - cRect.left,
        width: aRect.width,
        ready: true,
      })
    }
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [activeId])

  return (
    <>
      {/* Subtle Apple Liquid Glass SVG lens filter (scoped only to the floating nav rim) */}
      <svg className="liquid-svg-defs" aria-hidden="true">
        <defs>
          <filter id="liquid-glass-lens" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="3" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="2" result="softNoise" />
            <feDisplacementMap in="SourceGraphic" in2="softNoise" scale="4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <header className="lg-nav-wrap">
        <nav className="lg-nav" aria-label="Main navigation">
          {/* Specular liquid glass rim layer */}
          <span className="lg-nav-rim" aria-hidden="true" />

          <a href="#top" className="lg-brand" onClick={() => setActiveId("top")}>
            <span className="lg-brand-mark" aria-hidden="true">Y</span>
            <span className="lg-brand-name">Yugi</span>
          </a>

          <div className="lg-links" ref={listRef}>
            {indicator.ready && (
              <span
                className="lg-active-pill"
                aria-hidden="true"
                style={{
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  width: `${indicator.width}px`,
                }}
              />
            )}
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el
                }}
                href={item.href}
                className={`lg-link ${activeId === item.id ? "is-active" : ""}`}
                onClick={() => setActiveId(item.id)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a href="#contact" className="lg-cta">
            Let&apos;s talk <ArrowUpRight size={15} strokeWidth={2} />
          </a>

          <button
            type="button"
            className="lg-mobile-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
          </button>
        </nav>

        {/* Mobile Liquid Glass Popover */}
        {mobileOpen && (
          <div className="lg-mobile-sheet" role="dialog" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`lg-mobile-link ${activeId === item.id ? "is-active" : ""}`}
                onClick={() => {
                  setActiveId(item.id)
                  setMobileOpen(false)
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="lg-mobile-cta"
              onClick={() => setMobileOpen(false)}
            >
              Let&apos;s talk <ArrowUpRight size={15} strokeWidth={2} />
            </a>
          </div>
        )}
      </header>
    </>
  )
}

"use client"

/*
 * Lightweight, zero-WebGL interactive Lanyard ID card.
 * Uses a damped spring/pendulum physics loop that automatically sleeps
 * at 0% CPU/GPU once settled, and wakes instantly on drag or tap.
 * Native DOM rendering keeps typography and profile.jpg razor-sharp at any DPI.
 */

import { memo, useCallback, useEffect, useRef } from "react"

const ANCHOR_X = 200
const ANCHOR_Y = 0
const REST_LEN = 128

const Lanyard = memo(function Lanyard({ className }: { className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const strapBackRef = useRef<SVGPathElement>(null)
  const strapFrontRef = useRef<SVGPathElement>(null)

  const state = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    vAngle: 0,
    dragging: false,
    pointerId: -1,
    startClientX: 0,
    startClientY: 0,
    grabOffsetX: 0,
    grabOffsetY: 0,
    rafId: 0,
    running: false,
  })

  const renderFrame = useCallback(() => {
    const s = state.current
    const card = cardRef.current
    const back = strapBackRef.current
    const front = strapFrontRef.current
    if (!card || !back || !front) return

    const tiltY = Math.max(-22, Math.min(22, s.x * 0.16 + s.vx * 0.8))
    const tiltX = Math.max(-14, Math.min(14, -s.y * 0.1 - s.vy * 0.4))

    card.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) rotateZ(${s.angle.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg)`

    // Attachment point at top-center of card (in SVG 400x540 space)
    const rad = (s.angle * Math.PI) / 180
    const clipX = ANCHOR_X + s.x + Math.sin(rad) * 14
    const clipY = REST_LEN + s.y - Math.cos(rad) * 4

    // Natural gravity curve for the two sides of the woven lanyard strap
    const midX = (ANCHOR_X + clipX) * 0.5 + s.x * 0.12
    const midY = (ANCHOR_Y + clipY) * 0.52

    back.setAttribute("d", `M ${ANCHOR_X - 18} ${ANCHOR_Y} Q ${midX - 10} ${midY} ${clipX - 5} ${clipY}`)
    front.setAttribute("d", `M ${ANCHOR_X + 18} ${ANCHOR_Y} Q ${midX + 10} ${midY} ${clipX + 5} ${clipY}`)
  }, [])

  const tick = useCallback(() => {
    const s = state.current

    if (!s.dragging) {
      // Spring back toward rest position (0, 0)
      const stiffness = 0.065
      const damping = 0.89

      s.vx = (s.vx + -s.x * stiffness) * damping
      s.vy = (s.vy + -s.y * stiffness) * damping
      s.x += s.vx
      s.y += s.vy

      // Pendulum angle follows horizontal displacement & velocity
      const targetAngle = Math.max(-28, Math.min(28, -s.x * 0.18 - s.vx * 0.9))
      s.vAngle = (s.vAngle + (targetAngle - s.angle) * 0.14) * 0.84
      s.angle += s.vAngle

      const settled =
        Math.abs(s.x) < 0.08 &&
        Math.abs(s.y) < 0.08 &&
        Math.abs(s.vx) < 0.05 &&
        Math.abs(s.vy) < 0.05 &&
        Math.abs(s.angle) < 0.08 &&
        Math.abs(s.vAngle) < 0.05

      if (settled) {
        s.x = 0
        s.y = 0
        s.vx = 0
        s.vy = 0
        s.angle = 0
        s.vAngle = 0
        renderFrame()
        s.running = false
        s.rafId = 0
        return
      }
    } else {
      const targetAngle = Math.max(-26, Math.min(26, -s.x * 0.15))
      s.angle += (targetAngle - s.angle) * 0.22
    }

    renderFrame()
    s.rafId = requestAnimationFrame(tick)
  }, [renderFrame])

  const wake = useCallback(() => {
    const s = state.current
    if (s.running) return
    s.running = true
    s.rafId = requestAnimationFrame(tick)
  }, [tick])

  useEffect(() => {
    renderFrame()
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!reduced) {
      const id = setTimeout(() => {
        state.current.vx = 10
        state.current.vAngle = -4
        wake()
      }, 220)
      return () => {
        clearTimeout(id)
        if (state.current.rafId) cancelAnimationFrame(state.current.rafId)
      }
    }
    return () => {
      if (state.current.rafId) cancelAnimationFrame(state.current.rafId)
    }
  }, [renderFrame, wake])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current
    e.currentTarget.setPointerCapture(e.pointerId)
    s.dragging = true
    s.pointerId = e.pointerId
    s.startClientX = e.clientX
    s.startClientY = e.clientY
    s.grabOffsetX = e.clientX - s.x
    s.grabOffsetY = e.clientY - s.y
    s.vx = 0
    s.vy = 0
    wake()
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current
    if (!s.dragging || e.pointerId !== s.pointerId) return
    const nx = Math.max(-130, Math.min(130, e.clientX - s.grabOffsetX))
    const ny = Math.max(-55, Math.min(95, e.clientY - s.grabOffsetY))
    s.vx = (nx - s.x) * 0.45
    s.vy = (ny - s.y) * 0.45
    s.x = nx
    s.y = ny
  }

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current
    if (!s.dragging || e.pointerId !== s.pointerId) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    s.dragging = false
    s.pointerId = -1

    // Tap impulse if barely moved
    if (Math.hypot(e.clientX - s.startClientX, e.clientY - s.startClientY) < 6) {
      const dir = Math.random() > 0.5 ? 1 : -1
      s.vx = dir * 14
      s.vy = -4
      s.vAngle = -dir * 6
    }
    wake()
  }

  return (
    <div
      ref={stageRef}
      className={`lanyard-2d ${className ?? ""}`}
      aria-label="Kartu identitas Yugi Indra Prakasa, bisa digeser atau diketuk"
      role="img"
    >
      {/* Dynamic woven lanyard strap */}
      <svg className="lanyard-strap-svg" viewBox="0 0 400 540" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <path ref={strapBackRef} className="strap-back" d="M 182 0 Q 190 66 195 124" />
        <path ref={strapFrontRef} className="strap-front" d="M 218 0 Q 210 66 205 124" />
      </svg>

      {/* Interactive 3D-tilting ID card */}
      <div
        ref={cardRef}
        className="lanyard-card-wrap"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="lanyard-clip" aria-hidden="true">
          <span className="lanyard-ring" />
          <span className="lanyard-clasp" />
        </div>

        <div className="id-card">
          <div className="id-card-top">
            <span className="id-slot" aria-hidden="true" />
            <div className="id-card-top-row">
              <strong>YUGI.DEV</strong>
              <span>ID 2022-TI</span>
            </div>
          </div>

          <div className="id-card-body">
            <div className="id-photo-wrap">
              <img src="/profile.jpg" alt="Foto Yugi Indra Prakasa" draggable={false} />
            </div>

            <dl className="id-fields">
              <div>
                <dt>Lulus</dt>
                <dd>2026</dd>
              </div>
              <div>
                <dt>IPK</dt>
                <dd>3,63</dd>
              </div>
              <div>
                <dt>Sertifikasi</dt>
                <dd>BNSP DS</dd>
              </div>
              <div className="id-ready">
                <span className="id-ready-dot" aria-hidden="true" />
                <span>Ready to join</span>
              </div>
            </dl>
          </div>

          <div className="id-card-name">
            <div className="id-full-name">Yugi Indra Prakasa</div>
            <div className="id-major">S1 Teknik Informatika · Universitas Gunadarma</div>
          </div>

          <div className="id-card-footer">
            <div className="id-barcode" aria-hidden="true" />
            <div className="id-loc">
              <span>Cibinong, Bogor</span>
              <span>2022 – 2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})

export default Lanyard

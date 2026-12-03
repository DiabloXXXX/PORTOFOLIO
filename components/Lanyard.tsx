"use client"

/*
 * Interactive 3D lanyard ID card.
 * Physics rope (rapier) + meshline strap, card face drawn on a canvas texture.
 * Drag the card to pull it, click/tap it to make it swing.
 * Put your photo at /public/profile.jpg (portrait, ~800x800 or larger).
 */

import * as THREE from "three"
import { memo, Suspense, useEffect, useMemo, useRef, useState } from "react"
import { Canvas, extend, useFrame, useThree, type ThreeElement, type ThreeEvent } from "@react-three/fiber"
import { Environment, Lightformer } from "@react-three/drei"
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from "@react-three/rapier"
import { MeshLineGeometry, MeshLineMaterial } from "meshline"

extend({ MeshLineGeometry, MeshLineMaterial })

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>
    meshLineMaterial: ThreeElement<typeof MeshLineMaterial>
  }
}

const PHOTO_SRC = "/profile.jpg"
const CARD_W = 1.6
const CARD_H = 2.25
const TEX_W = 800
const TEX_H = 1125

const ACCENT = "#0071e3"
const INK = "#0f172a"
const INK_2 = "#64748b"
const PAPER = "#ffffff"
const RAISED = "#eef3fb"

const GRAVITY: [number, number, number] = [0, -40, 0]
const CAMERA_CONFIG = { position: [0, 0, 11.8] as [number, number, number], fov: 25 }
const DPR_RANGE: [number, number] = [1, 1.25]
const GL_CONFIG = { alpha: true, antialias: true, powerPreference: "high-performance" as const }
const CANVAS_STYLE = { touchAction: "pan-y" as const }

type Body = RapierRigidBody & { lerped?: THREE.Vector3 }

function cssFont(variable: string, fallback: string) {
  if (typeof window === "undefined") return fallback
  const v = getComputedStyle(document.body).getPropertyValue(variable).trim()
  return v ? `${v}, ${fallback}` : fallback
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawFront(canvas: HTMLCanvasElement, photo: HTMLImageElement | null) {
  const ctx = canvas.getContext("2d")!
  const sans = cssFont("--font-sans-main", "system-ui, sans-serif")
  const mono = cssFont("--font-mono-main", "ui-monospace, monospace")

  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, TEX_W, TEX_H)

  // Top band with the strap slot
  ctx.fillStyle = ACCENT
  ctx.fillRect(0, 0, TEX_W, 150)
  ctx.fillStyle = "rgba(0,0,0,0.35)"
  roundRect(ctx, TEX_W / 2 - 70, 40, 140, 26, 13)
  ctx.fill()
  ctx.fillStyle = "#ffffff"
  ctx.font = `700 34px ${mono}`
  ctx.textBaseline = "alphabetic"
  ctx.fillText("YUGI.DEV", 60, 122)
  ctx.textAlign = "right"
  ctx.font = `600 28px ${mono}`
  ctx.fillText("ID 2022-TI", TEX_W - 60, 122)
  ctx.textAlign = "left"

  // Photo
  const px = 60
  const py = 200
  const ps = 400
  ctx.save()
  roundRect(ctx, px, py, ps, ps * 1.2, 16)
  ctx.clip()
  if (photo) {
    const ratio = photo.width / photo.height
    const target = 1 / 1.2
    let sw = photo.width
    let sh = photo.height
    if (ratio > target) sw = photo.height * target
    else sh = photo.width / target
    ctx.drawImage(photo, (photo.width - sw) / 2, (photo.height - sh) / 2, sw, sh, px, py, ps, ps * 1.2)
  } else {
    ctx.fillStyle = RAISED
    ctx.fillRect(px, py, ps, ps * 1.2)
    ctx.fillStyle = "#b8cbe6"
    ctx.beginPath()
    ctx.arc(px + ps / 2, py + 195, 84, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(px + ps / 2, py + 470, 165, 145, 0, Math.PI, 0)
    ctx.fill()
    ctx.strokeStyle = "rgba(15,23,42,0.1)"
    ctx.lineWidth = 4
    roundRect(ctx, px + 2, py + 2, ps - 4, ps * 1.2 - 4, 14)
    ctx.stroke()
    ctx.fillStyle = INK
    ctx.font = `700 22px ${mono}`
    ctx.textAlign = "center"
    ctx.fillText("YOUR PHOTO", px + ps / 2, py + 46)
    ctx.fillStyle = INK_2
    ctx.font = `400 18px ${mono}`
    ctx.fillText("public/profile.jpg", px + ps / 2, py + ps * 1.2 - 20)
    ctx.textAlign = "left"
  }
  ctx.restore()

  // Side fields
  const fx = px + ps + 36
  const field = (label: string, value: string, y: number) => {
    ctx.fillStyle = "#334155"
    ctx.font = `600 24px ${mono}`
    ctx.fillText(label, fx, y)
    ctx.fillStyle = INK
    ctx.font = `700 34px ${sans}`
    ctx.fillText(value, fx, y + 40)
  }
  field("Lulus", "2026", 236)
  field("IPK", "3,63", 346)
  field("Sertifikasi", "BNSP DS", 456)
  ctx.fillStyle = "#0f8a5f"
  ctx.beginPath()
  ctx.arc(fx + 9, 562, 9, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = INK
  ctx.font = `600 24px ${mono}`
  ctx.fillText("Ready to", fx + 28, 570)
  ctx.fillText("join now", fx, 604)

  // Name & role
  ctx.fillStyle = INK
  ctx.font = `600 64px ${sans}`
  ctx.fillText("Yugi Indra", 60, 760)
  ctx.fillText("Prakasa", 60, 830)
  ctx.fillStyle = INK_2
  ctx.font = `400 28px ${sans}`
  ctx.fillText("S1 Teknik Informatika", 60, 884)
  ctx.fillText("Universitas Gunadarma", 60, 922)

  // Footer: hairline + barcode
  ctx.fillStyle = "rgba(15,23,42,0.12)"
  ctx.fillRect(60, 970, TEX_W - 120, 2)
  ctx.fillStyle = INK
  let x = 60
  let seed = 7
  while (x < 420) {
    seed = (seed * 9301 + 49297) % 233280
    const w = 2 + Math.floor((seed / 233280) * 6)
    ctx.fillRect(x, 1000, w, 70)
    x += w + 3 + Math.floor((seed / 233280) * 5)
  }
  ctx.fillStyle = INK_2
  ctx.font = `400 22px ${mono}`
  ctx.textAlign = "right"
  ctx.fillText("Cibinong, Bogor", TEX_W - 60, 1040)
  ctx.fillText("2022 – 2026", TEX_W - 60, 1072)
  ctx.textAlign = "left"
}

function drawBack(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!
  const sans = cssFont("--font-sans-main", "system-ui, sans-serif")
  const mono = cssFont("--font-mono-main", "ui-monospace, monospace")
  ctx.fillStyle = INK
  ctx.fillRect(0, 0, TEX_W, TEX_H)
  ctx.fillStyle = "rgba(0,0,0,0.45)"
  roundRect(ctx, TEX_W / 2 - 70, 40, 140, 26, 13)
  ctx.fill()
  ctx.fillStyle = "#38bdf8"
  ctx.font = `600 120px ${sans}`
  ctx.fillText("YUGI", 60, 520)
  ctx.fillText(".DEV", 60, 640)
  ctx.fillStyle = "#94a3b8"
  ctx.font = `400 26px ${mono}`
  ctx.fillText("yugiindra40@gmail.com", 60, 960)
  ctx.fillText("linktr.ee/Iguyy", 60, 1004)
}

function drawStrap(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!
  const mono = cssFont("--font-mono-main", "ui-monospace, monospace")
  ctx.fillStyle = ACCENT
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = "rgba(0,0,0,0.18)"
  ctx.fillRect(0, 0, canvas.width, 6)
  ctx.fillRect(0, canvas.height - 6, canvas.width, 6)
  ctx.fillStyle = "#ffffff"
  ctx.font = `700 40px ${mono}`
  ctx.textBaseline = "middle"
  ctx.fillText("YUGI.DEV  •  ", 24, canvas.height / 2 + 2)
}

function useCardTextures() {
  const [version, setVersion] = useState(0)
  const textures = useMemo(() => {
    const make = (w: number, h: number) => {
      const c = document.createElement("canvas")
      c.width = w
      c.height = h
      const t = new THREE.CanvasTexture(c)
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = 8
      return { c, t }
    }
    return { front: make(TEX_W, TEX_H), back: make(TEX_W, TEX_H), strap: make(512, 96) }
  }, [])

  useEffect(() => {
    let cancelled = false
    const paint = (photo: HTMLImageElement | null) => {
      if (cancelled) return
      drawFront(textures.front.c, photo)
      drawBack(textures.back.c)
      drawStrap(textures.strap.c)
      textures.front.t.needsUpdate = true
      textures.back.t.needsUpdate = true
      textures.strap.t.needsUpdate = true
      setVersion((v) => v + 1)
    }
    document.fonts.ready.then(() => {
      paint(null)
      const img = new Image()
      img.onload = () => paint(img)
      img.src = PHOTO_SRC
    })
    return () => {
      cancelled = true
      textures.front.t.dispose()
      textures.back.t.dispose()
      textures.strap.t.dispose()
    }
  }, [textures])

  return { ...textures, version }
}

function Band({ maxSpeed = 50, minSpeed = 10 }: { maxSpeed?: number; minSpeed?: number }) {
  const band = useRef<THREE.Mesh<MeshLineGeometry, MeshLineMaterial>>(null)
  const fixed = useRef<Body>(null!)
  const j1 = useRef<Body>(null!)
  const j2 = useRef<Body>(null!)
  const j3 = useRef<Body>(null!)
  const card = useRef<Body>(null!)
  const downAt = useRef<{ x: number; y: number } | null>(null)

  const vec = useMemo(() => new THREE.Vector3(), [])
  const ang = useMemo(() => new THREE.Vector3(), [])
  const rot = useMemo(() => new THREE.Vector3(), [])
  const dir = useMemo(() => new THREE.Vector3(), [])

  const { width, height } = useThree((s) => s.size)
  const resolution = useMemo(() => new THREE.Vector2(width, height), [width, height])
  const repeat = useMemo(() => new THREE.Vector2(-4, 1), [])
  const materialArgs = useMemo(() => [{ resolution: new THREE.Vector2(1, 1) }] as const, [])
  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]),
  )
  curve.curveType = "chordal"

  const [dragged, drag] = useState<THREE.Vector3 | false>(false)
  const [hovered, hover] = useState(false)
  const { front, back, strap } = useCardTextures()

  strap.t.wrapS = strap.t.wrapT = THREE.RepeatWrapping

  const segmentProps = {
    type: "dynamic" as const,
    canSleep: true,
    colliders: false as const,
    angularDamping: 2,
    linearDamping: 2,
  }

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1])
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1])
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1])
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, CARD_H / 2 + 0.33, 0],
  ])

  useEffect(() => {
    if (!hovered) return
    document.body.style.cursor = dragged ? "grabbing" : "grab"
    return () => {
      document.body.style.cursor = ""
    }
  }, [hovered, dragged])

  // Entrance swing
  useEffect(() => {
    const id = setTimeout(() => {
      card.current?.applyImpulse({ x: 3, y: 0, z: -1 }, true)
    }, 250)
    return () => clearTimeout(id)
  }, [])

  useFrame((state, delta) => {
    if (dragged && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera)
      dir.copy(vec).sub(state.camera.position).normalize()
      vec.add(dir.multiplyScalar(state.camera.position.length()))
      ;[card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp())
      card.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      })
    }
    if (!fixed.current || !j1.current || !j2.current || !j3.current || !card.current || !band.current) return
    ;[j1, j2].forEach((r) => {
      const b = r.current
      if (!b.lerped) b.lerped = new THREE.Vector3().copy(b.translation() as THREE.Vector3)
      const d = Math.max(0.1, Math.min(1, b.lerped.distanceTo(b.translation() as THREE.Vector3)))
      b.lerped.lerp(b.translation() as THREE.Vector3, delta * (minSpeed + d * (maxSpeed - minSpeed)))
    })
    curve.points[0].copy(j3.current.translation() as THREE.Vector3)
    curve.points[1].copy(j2.current.lerped!)
    curve.points[2].copy(j1.current.lerped!)
    curve.points[3].copy(fixed.current.translation() as THREE.Vector3)
    band.current.geometry.setPoints(curve.getPoints(20))
    ang.copy(card.current.angvel() as THREE.Vector3)
    rot.copy(card.current.rotation() as unknown as THREE.Vector3)
    card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true)
  })

  const onDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    ;(e.target as Element).setPointerCapture(e.pointerId)
    downAt.current = { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY }
    drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation() as THREE.Vector3)))
  }

  const onUp = (e: ThreeEvent<PointerEvent>) => {
    ;(e.target as Element).releasePointerCapture(e.pointerId)
    drag(false)
    const start = downAt.current
    downAt.current = null
    if (start && Math.hypot(e.nativeEvent.clientX - start.x, e.nativeEvent.clientY - start.y) < 6) {
      // A tap: give it a swing
      requestAnimationFrame(() => {
        const side = Math.random() > 0.5 ? 1 : -1
        card.current?.applyImpulse({ x: side * (3 + Math.random() * 2), y: 1.5, z: -1 }, true)
        card.current?.applyTorqueImpulse({ x: 0, y: side * 0.08, z: 0 }, true)
      })
    }
  }

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0, -1, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0, -2, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0, -3, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[0, -3 - CARD_H / 2 - 0.33, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.01]} />
          <group
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerDown={onDown}
            onPointerUp={onUp}
          >
            {/* Card body */}
            <mesh>
              <boxGeometry args={[CARD_W, CARD_H, 0.02]} />
              <meshStandardMaterial color={PAPER} roughness={0.5} />
            </mesh>
            <mesh position={[0, 0, 0.0105]}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <meshPhysicalMaterial
                map={front.t}
                roughness={0.72}
                metalness={0}
                clearcoat={0.12}
                clearcoatRoughness={0.45}
                envMapIntensity={0.22}
              />
            </mesh>
            <mesh position={[0, 0, -0.0105]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <meshStandardMaterial map={back.t} roughness={0.6} envMapIntensity={0.35} />
            </mesh>
            {/* Clip */}
            <mesh position={[0, CARD_H / 2 + 0.08, 0]}>
              <boxGeometry args={[0.22, 0.2, 0.05]} />
              <meshStandardMaterial color="#c9c9cc" metalness={1} roughness={0.25} />
            </mesh>
            <mesh position={[0, CARD_H / 2 + 0.26, 0]}>
              <torusGeometry args={[0.08, 0.022, 12, 32]} />
              <meshStandardMaterial color="#d6d6d9" metalness={1} roughness={0.2} />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          args={materialArgs}
          color="white"
          depthTest={false}
          resolution={resolution}
          useMap={1}
          map={strap.t}
          repeat={repeat}
          lineWidth={1}
        />
      </mesh>
    </>
  )
}

const Lanyard = memo(function Lanyard({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [reduced, setReduced] = useState(false)
  const [inView, setInView] = useState(true)
  const [scrolling, setScrolling] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    const on = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Pause WebGL/Rapier while the user is actively scrolling so scroll stays 60-120fps
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null
    const onScroll = () => {
      setScrolling((prev) => (prev ? prev : true))
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => setScrolling(false), 180)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (timer) clearTimeout(timer)
    }
  }, [])

  const active = inView && !scrolling

  return (
    <div ref={containerRef} className={className} aria-label="Kartu identitas Yugi Indra Prakasa, bisa digeser" role="img">
      <Canvas
        frameloop={active ? "always" : "never"}
        camera={CAMERA_CONFIG}
        dpr={DPR_RANGE}
        gl={GL_CONFIG}
        style={CANVAS_STYLE}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[2, 4, 6]} intensity={0.65} />
        <Suspense fallback={null}>
          <Physics interpolate gravity={GRAVITY} timeStep={1 / 60} paused={reduced || !active}>
            <Band />
          </Physics>
          <Environment resolution={64} frames={1} blur={0.75}>
            <Lightformer intensity={1.2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={1.5} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={1.5} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3.5} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  )
})

export default Lanyard

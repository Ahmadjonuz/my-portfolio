'use client'

import { useEffect, useRef } from 'react'

type Drop = {
  x: number
  y: number
  len: number
  speed: number
  thickness: number
  opacity: number
  layer: number // 0 = far, 1 = mid, 2 = near
}

// Parallax depth per layer: near layers move more with the mouse.
const LAYER_PARALLAX = [6, 14, 26]
const LAYER_WIND = [0.6, 1.1, 1.8]

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  // Parallax targets, smoothed each frame.
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    const root = rootRef.current
    if (!canvas || !root) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let width = 0
    let height = 0
    let dpr = 1
    let drops: Drop[] = []
    let raf = 0
    let splashes: { x: number; y: number; r: number; a: number }[] = []

    const makeDrop = (): Drop => {
      const layer = Math.random() < 0.5 ? 0 : Math.random() < 0.7 ? 1 : 2
      const depth = layer / 2
      return {
        x: Math.random() * (width + 200) - 100,
        y: Math.random() * height,
        len: 10 + depth * 26 + Math.random() * 12,
        speed: 5 + depth * 9 + Math.random() * 5,
        thickness: 0.8 + depth * 1.4,
        opacity: 0.12 + depth * 0.35 + Math.random() * 0.15,
        layer,
      }
    }

    const createDrops = () => {
      const count = Math.min(360, Math.floor((width * height) / 5200))
      drops = Array.from({ length: count }, makeDrop)
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = root.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createDrops()
    }

    // Wet floor band where drops splash.
    const floorY = () => height * 0.9

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.lineCap = 'round'

      const px = current.current.x
      const py = current.current.y

      for (const d of drops) {
        const off = LAYER_PARALLAX[d.layer]
        const wind = LAYER_WIND[d.layer]
        const dx = d.x + px * off
        const dy = d.y + py * off * 0.4
        ctx.strokeStyle = `rgba(165, 210, 255, ${d.opacity})`
        ctx.lineWidth = d.thickness
        ctx.beginPath()
        ctx.moveTo(dx, dy)
        ctx.lineTo(dx + wind, dy + d.len)
        ctx.stroke()

        d.y += d.speed
        d.x += wind * 0.5

        const fy = floorY()
        if (d.y + d.len >= fy && d.layer >= 1 && Math.random() < 0.06) {
          splashes.push({ x: dx, y: fy, r: 0, a: d.opacity * 0.9 })
        }
        if (d.y > height) {
          Object.assign(d, makeDrop(), { y: -d.len, x: Math.random() * width })
        }
      }

      // Splash ripples on the wet floor.
      splashes = splashes.filter((s) => s.a > 0.02)
      for (const s of splashes) {
        ctx.strokeStyle = `rgba(180, 215, 255, ${s.a})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.ellipse(s.x, s.y, s.r, s.r * 0.35, 0, 0, Math.PI * 2)
        ctx.stroke()
        s.r += 0.8
        s.a -= 0.03
      }
    }

    const loop = () => {
      // Smoothly ease parallax toward the target.
      current.current.x += (target.current.x - current.current.x) * 0.06
      current.current.y += (target.current.y - current.current.y) * 0.06

      // Move DOM parallax layers (clouds, fog, glow).
      const layers = root.querySelectorAll<HTMLElement>('[data-depth]')
      layers.forEach((el) => {
        const depth = Number(el.dataset.depth) || 0
        el.style.transform = `translate3d(${current.current.x * depth}px, ${
          current.current.y * depth * 0.5
        }px, 0)`
      })

      drawFrame()
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e: MouseEvent) => {
      const rect = root.getBoundingClientRect()
      // Normalize to -1..1 relative to hero center.
      target.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      target.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }

    const onLeave = () => {
      target.current.x = 0
      target.current.y = 0
    }

    resize()
    window.addEventListener('resize', resize)

    if (prefersReduced) {
      drawFrame()
    } else {
      window.addEventListener('mousemove', onMove)
      root.addEventListener('mouseleave', onLeave)
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      root.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Stormy base sky */}
      <div className="absolute inset-0 bg-[radial-gradient(130%_100%_at_50%_-20%,oklch(0.34_0.07_250)_0%,oklch(0.23_0.055_255)_40%,oklch(0.15_0.04_258)_78%,oklch(0.12_0.03_260)_100%)]" />

      {/* Slowly drifting storm clouds (parallax) */}
      <div
        data-depth="0.6"
        className="hero-cloud absolute -top-[10%] left-[-10%] h-[55%] w-[70%] rounded-full bg-[radial-gradient(circle,oklch(0.28_0.05_255/0.9),transparent_70%)] blur-3xl"
        style={{ animation: 'cloud-drift 26s ease-in-out infinite alternate' }}
      />
      <div
        data-depth="1"
        className="hero-cloud absolute -top-[6%] right-[-12%] h-[50%] w-[65%] rounded-full bg-[radial-gradient(circle,oklch(0.22_0.05_258/0.95),transparent_68%)] blur-3xl"
        style={{
          animation: 'cloud-drift 34s ease-in-out infinite alternate-reverse',
        }}
      />
      <div
        data-depth="1.6"
        className="hero-cloud absolute top-[2%] left-[20%] h-[42%] w-[55%] rounded-full bg-[radial-gradient(circle,oklch(0.2_0.045_260/0.85),transparent_65%)] blur-3xl"
        style={{ animation: 'cloud-drift 30s ease-in-out infinite alternate' }}
      />

      {/* Distant lightning flash */}
      <div
        className="hero-flash absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(70%_90%_at_50%_0%,oklch(0.85_0.06_235/0.9),transparent_70%)]"
        style={{ animation: 'lightning 11s ease-out infinite' }}
      />

      {/* Cool glow halo behind the text (parallax) */}
      <div
        data-depth="2"
        className="absolute left-1/2 top-[38%] h-[45vh] w-[70vw] -translate-x-1/2 rounded-full bg-primary/15 blur-[130px]"
      />

      {/* Rain canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Light fog rolling across the mid-lower scene (parallax) */}
      <div
        data-depth="0.8"
        className="hero-fog absolute bottom-[8%] left-[-15%] h-[38%] w-[130%] bg-[radial-gradient(60%_100%_at_50%_100%,oklch(0.6_0.05_235/0.28),transparent_75%)] blur-2xl"
        style={{ animation: 'fog-roll 24s ease-in-out infinite' }}
      />

      {/* Wet reflective floor */}
      <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-[oklch(0.12_0.035_258)] via-[oklch(0.16_0.04_256/0.6)] to-transparent" />
      <div
        className="hero-wet absolute inset-x-0 bottom-0 h-[16%] bg-[linear-gradient(to_top,oklch(0.78_0.13_220/0.22),transparent)] mix-blend-screen"
        style={{ animation: 'wet-shimmer 7s ease-in-out infinite' }}
      />
      {/* Thin waterline highlight */}
      <div className="absolute inset-x-0 bottom-[21%] h-px bg-primary/25 blur-[1px]" />

      {/* Cinematic vignette + fade into next section */}
      <div className="absolute inset-0 bg-[radial-gradient(110%_100%_at_50%_45%,transparent_50%,oklch(0.1_0.03_258/0.75)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </div>
  )
}

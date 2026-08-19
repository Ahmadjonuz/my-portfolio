'use client'

import { useEffect, useRef } from 'react'

type Drop = {
  x: number
  y: number
  len: number
  speed: number
  opacity: number
}

export function RainBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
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

    const createDrops = () => {
      // Density scales with viewport but stays light on mobile.
      const count = Math.min(
        220,
        Math.floor((width * height) / 9000),
      )
      drops = Array.from({ length: count }, () => makeDrop())
    }

    const makeDrop = (): Drop => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 12 + Math.random() * 22,
      speed: 4 + Math.random() * 6,
      opacity: 0.1 + Math.random() * 0.35,
    })

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createDrops()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.lineCap = 'round'
      // Slight diagonal wind.
      const wind = 1.2
      for (const d of drops) {
        ctx.strokeStyle = `rgba(150, 200, 255, ${d.opacity})`
        ctx.lineWidth = 1.1
        ctx.beginPath()
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x + wind, d.y + d.len)
        ctx.stroke()

        d.y += d.speed
        d.x += wind * 0.5

        if (d.y > height) {
          d.y = -d.len
          d.x = Math.random() * width
        }
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)

    if (prefersReduced) {
      // Render a single static frame for reduced-motion users.
      ctx.clearRect(0, 0, width, height)
      for (const d of drops) {
        ctx.strokeStyle = `rgba(150, 200, 255, ${d.opacity})`
        ctx.lineWidth = 1.1
        ctx.beginPath()
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x + 1.2, d.y + d.len)
        ctx.stroke()
      }
    } else {
      raf = requestAnimationFrame(draw)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Deep atmospheric gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,oklch(0.3_0.08_248)_0%,oklch(0.2_0.05_255)_45%,oklch(0.14_0.04_258)_100%)]" />
      {/* Soft moving fog glow */}
      <div className="absolute left-1/2 top-0 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      {/* Rain canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* Vignette for cinematic depth */}
      <div className="absolute inset-0 bg-[radial-gradient(100%_100%_at_50%_50%,transparent_55%,oklch(0.1_0.03_258/0.7)_100%)]" />
    </div>
  )
}

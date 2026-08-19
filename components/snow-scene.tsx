'use client'

import type { CSSProperties} from 'react'

type SnowSceneProps = {
    mode?: 'page' | 'hero'
} 

type SnowflakeStyle = CSSProperties & {
    '--snow-mid':string
    '--snow-drift':string
}

const snowflakes = Array.from({length : 96 }, (_, index) =>{
    const depth = index % 3 
    const drift = -45 + ((index * 29) % 90)

    return{
        id:index,
        left: `${(index * 37) % 100}%`,
        size: 2 + depth * 1.7,
        duration: 8 + ((index * 13) % 8),
        delay: -((index *17)% 15),
        drift,
        opacity:0.35 + depth * 0.25,
        blur:depth === 0 ? 1 :0,
    }
})

export function SnowScene({ mode = 'hero' }: SnowSceneProps) {
  const flakes =
    mode === 'hero' ? snowflakes : snowflakes.slice(0, 64)

  return (
    <div
      aria-hidden="true"
      className={
        mode === 'hero'
          ? 'pointer-events-none absolute inset-0 overflow-hidden'
          : 'pointer-events-none fixed inset-0 -z-10 overflow-hidden'
      }
    >
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_-15%,oklch(0.58_0.06_220)_0%,oklch(0.36_0.045_238)_43%,oklch(0.19_0.03_248)_100%)]" />

      <div
        className="hero-cloud absolute -top-[12%] left-[-15%] h-[55%] w-[75%] rounded-full bg-white/10 blur-3xl"
        style={{
          animation: 'cloud-drift 30s ease-in-out infinite alternate',
        }}
      />

      <div
        className="hero-cloud absolute -top-[5%] right-[-18%] h-[50%] w-[70%] rounded-full bg-blue-100/10 blur-3xl"
        style={{
          animation:
            'cloud-drift 38s ease-in-out infinite alternate-reverse',
        }}
      />

      <div className="absolute inset-0">
        {flakes.map((flake) => (
          <span
            key={flake.id}
            className="snowflake absolute -top-6 rounded-full bg-white shadow-[0_0_10px_rgba(225,245,255,0.75)]"
            style={
              {
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                opacity: flake.opacity,
                filter: `blur(${flake.blur}px)`,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
                '--snow-mid': `${flake.drift / 2}px`,
                '--snow-drift': `${flake.drift}px`,
              } as SnowflakeStyle
            }
          />
        ))}
      </div>

      <div className="absolute left-1/2 top-[38%] h-[45vh] w-[70vw] -translate-x-1/2 rounded-full bg-cyan-100/10 blur-[130px]" />

      {mode === 'hero' && (
        <>
          <div className="absolute inset-x-0 bottom-0 h-[23%] bg-gradient-to-t from-blue-100/25 via-blue-100/5 to-transparent" />

          <div className="absolute -bottom-[10%] -left-[8%] h-[20%] w-[65%] rounded-[50%] bg-white/35 blur-xl" />

          <div className="absolute -bottom-[11%] -right-[12%] h-[22%] w-[70%] rounded-[50%] bg-blue-50/25 blur-2xl" />
        </>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(110%_100%_at_50%_45%,transparent_48%,oklch(0.13_0.025_248/0.65)_100%)]" />

      {mode === 'hero' && (
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
      )}
    </div>
  )
}
type CloudSceneProps = {
  mode?: 'page' | 'hero'
}

type CloudTone = 'light' | 'mid' | 'dark'

type CloudMassProps = {
  className: string
  duration: number
  tone?: CloudTone
  reverse?: boolean
}

function CloudMass({
  className,
  duration,
  tone = 'mid',
  reverse = false,
}: CloudMassProps) {
  const surface =
    tone === 'light'
      ? 'bg-[linear-gradient(180deg,oklch(0.9_0.018_220)_0%,oklch(0.68_0.028_232)_70%,oklch(0.48_0.035_242)_100%)]'
      : tone === 'dark'
        ? 'bg-[linear-gradient(180deg,oklch(0.62_0.025_230)_0%,oklch(0.43_0.032_240)_68%,oklch(0.29_0.032_246)_100%)]'
        : 'bg-[linear-gradient(180deg,oklch(0.78_0.022_225)_0%,oklch(0.57_0.03_237)_70%,oklch(0.38_0.035_245)_100%)]'

  return (
    <div
      className={`cloud-mass absolute ${className}`}
      style={{
        animationDuration: `${duration}s`,
        animationDirection: reverse
          ? 'alternate-reverse'
          : 'alternate',
      }}
    >
      {/* Bulutning asosiy tanasi */}
      <div
        className={`absolute bottom-[4%] left-[4%] z-10 h-[42%] w-[92%] rounded-[999px] ${surface} shadow-[0_25px_50px_oklch(0.12_0.025_245/0.3)]`}
      />

      {/* Chap gumbaz */}
      <div
        className={`absolute bottom-[18%] left-[10%] z-20 h-[55%] w-[30%] rounded-full ${surface}`}
      />

      {/* Markaziy katta gumbaz */}
      <div
        className={`absolute bottom-[13%] left-[31%] z-20 h-[78%] w-[39%] rounded-full ${surface}`}
      />

      {/* O‘ng gumbaz */}
      <div
        className={`absolute bottom-[16%] right-[8%] z-20 h-[58%] w-[32%] rounded-full ${surface}`}
      />

      {/* Bulut ostidagi soya */}
      <div className="absolute bottom-[2%] left-[8%] z-30 h-[24%] w-[84%] rounded-full bg-[linear-gradient(180deg,transparent,oklch(0.2_0.03_245/0.52))]" />

      {/* Yuqoridagi yumshoq yorug‘lik */}
      <div className="absolute left-[35%] top-[17%] z-30 h-[18%] w-[30%] rounded-full bg-white/10 blur-md" />
    </div>
  )
}

export function CloudScene({
  mode = 'hero',
}: CloudSceneProps) {
  return (
    <div
      aria-hidden="true"
      className={
        mode === 'hero'
          ? 'pointer-events-none absolute inset-0 overflow-hidden'
          : 'pointer-events-none fixed inset-0 -z-10 overflow-hidden'
      }
    >
      {/* Chuqurlikka ega bulutli osmon */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 5%, oklch(0.68 0.04 220 / 0.65) 0%, transparent 43%), linear-gradient(180deg, oklch(0.53 0.037 227) 0%, oklch(0.38 0.031 239) 52%, oklch(0.23 0.029 247) 100%)',
        }}
      />

      {mode === 'page' ? (
        <>
          {/* Sahifa bo‘ylab uzoqdagi bulutlar */}
          <CloudMass
            className="-left-52 top-[8%] h-36 w-[36rem] opacity-20 sm:h-44 sm:w-[43rem]"
            duration={45}
            tone="dark"
          />

          <CloudMass
            className="-right-56 top-[58%] h-32 w-[34rem] opacity-16 sm:h-40 sm:w-[40rem]"
            duration={52}
            tone="mid"
            reverse
          />
        </>
      ) : (
        <>
          {/* Chap tomondagi yaqin bulut */}
          <CloudMass
            className="-left-[16rem] top-[7%] h-48 w-[44rem] opacity-78 md:-left-[12rem] md:h-56 md:w-[52rem]"
            duration={34}
            tone="light"
          />

          {/* O‘ng tomondagi bulut */}
          <CloudMass
            className="-right-[15rem] top-[20%] h-44 w-[40rem] opacity-68 md:h-52 md:w-[47rem]"
            duration={41}
            tone="mid"
            reverse
          />

          {/* Uzoqdagi kichik bulut */}
          <CloudMass
            className="left-[32%] top-[8%] h-24 w-[25rem] opacity-20"
            duration={48}
            tone="dark"
          />

          {/* Pastdagi uzoq bulut */}
          <CloudMass
            className="bottom-[5%] left-[12%] h-32 w-[34rem] opacity-22"
            duration={50}
            tone="dark"
            reverse
          />

          <div className="absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-[oklch(0.2_0.028_247/0.8)] to-transparent" />
        </>
      )}

      {/* Chetlarni qoraytirish */}
      <div className="absolute inset-0 bg-[radial-gradient(105%_100%_at_50%_44%,transparent_52%,oklch(0.14_0.025_250/0.5)_100%)]" />

      {mode === 'hero' && (
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
      )}
    </div>
  )
}
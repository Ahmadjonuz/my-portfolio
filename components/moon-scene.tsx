type MoonSceneProps = {
    mode?: 'page' | 'hero'
}

const stars = Array.from({ length: 96 }, (_, index) => ({
    id: index,
    left: `${(index * 47 + 11) % 100}%`,
    top: `${(index * 71 + 7) % 92}%`,
    size: 1 + (index % 4) * 0.55,
    opacity: 0.26 + (index % 5) * 0.12,
    duration: 3 + (index % 7) * 0.7,
    delay: -((index * 13) % 10),
}))

const shootingStars = [
    {
        id: 1,
        top: '11%',
        left: '82%',
        duration: 12,
        delay: -3,
        length: 150,
    },
    {
        id: 2,
        top: '22%',
        left: '96%',
        duration: 16,
        delay: -9,
        length: 120,
    },
    {
        id: 3,
        top: '7%',
        left: '68%',
        duration: 20,
        delay: -14,
        length: 95,
    },
]
export function MoonScene({
    mode = 'hero',
}: MoonSceneProps) {
    const visibleStars =
        mode === 'page'
            ? stars.slice(0, 58)
            : stars.slice(58)

    return (
        <div
            aria-hidden="true"
            className={
                mode === 'hero'
                    ? 'pointer-events-none absolute inset-0 overflow-hidden'
                    : 'pointer-events-none fixed inset-0 -z-10 overflow-hidden'
            }
        >
            {/* Tungi osmon */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        'radial-gradient(circle at 78% 15%, oklch(0.34 0.085 270 / 0.5) 0%, transparent 34%), linear-gradient(180deg, oklch(0.15 0.055 272) 0%, oklch(0.1 0.042 266) 55%, oklch(0.065 0.028 260) 100%)',
                }}
            />

            {/* Yulduzlar */}
            <div className="absolute inset-0 z-10">
                {visibleStars.map((star) => (
                    <span
                        key={star.id}
                        className="moon-star absolute rounded-full bg-blue-50 shadow-[0_0_7px_oklch(0.9_0.06_220/0.8)]"
                        style={{
                            left: star.left,
                            top: star.top,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            opacity: star.opacity,
                            animationDuration: `${star.duration}s`,
                            animationDelay: `${star.delay}s`,
                        }}
                    />
                ))}
            </div>

            {mode === 'hero' && (
                <>
                    {/* Turli vaqtlarda uchadigan yulduzlar */}
                    <div className="absolute inset-0 z-10 overflow-hidden">
                        {shootingStars.map((star) => (
                            <div
                                key={star.id}
                                className="shooting-star absolute opacity-0"
                                style={{
                                    top: star.top,
                                    left: star.left,
                                    animationDuration: `${star.duration}s`,
                                    animationDelay: `${star.delay}s`,
                                }}
                            >
                                {/* Chiziq alohida aylantiriladi.
                            Tashqi div esa uchish uchun harakatlanadi. */}
                                <div
                                    className="relative h-[2px]"
                                    style={{
                                        width: `${star.length}px`,
                                        transform: 'rotate(-32deg)',
                                        transformOrigin: 'left center',
                                    }}
                                >
                                    {/* Yulduzning izi */}
                                    <span className="absolute inset-0 bg-gradient-to-r from-white via-blue-100/75 to-transparent" />

                                    {/* Yulduzning yorqin boshi */}
                                    <span className="absolute -left-1 -top-[3px] h-2 w-2 rounded-full bg-white shadow-[0_0_14px_oklch(0.95_0.06_220/0.95)]" />
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Oy va uning nuri uchun umumiy markaz */}
                    <div className="absolute right-[7%] top-[12%] z-20 h-32 w-32 sm:right-[9%] sm:h-44 sm:w-44">
                        {/* Oy nuri */}
                        <div className="absolute left-1/2 top-1/2 h-[320%] w-[320%] -translate-x-1/2 -translate-y-1/2">
                            <div className="moon-halo h-full w-full rounded-full bg-[radial-gradient(circle,oklch(0.9_0.055_220/0.3)_0%,oklch(0.68_0.08_245/0.12)_38%,transparent_72%)]" />
                        </div>

                        {/* Oy diski */}
                        <div className="relative z-10 h-full w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_34%_28%,white_0%,oklch(0.93_0.025_220)_30%,oklch(0.77_0.035_235)_70%,oklch(0.55_0.045_250)_100%)] shadow-[0_0_65px_oklch(0.86_0.065_225/0.65)]">
                            {/* Oy yuzasidagi chuqurchalar */}
                            <span className="absolute left-[18%] top-[22%] h-[17%] w-[17%] rounded-full bg-[oklch(0.62_0.035_245/0.24)] blur-[1px]" />

                            <span className="absolute right-[18%] top-[35%] h-[23%] w-[23%] rounded-full bg-[oklch(0.58_0.04_250/0.2)] blur-[1px]" />

                            <span className="absolute bottom-[18%] left-[34%] h-[14%] w-[14%] rounded-full bg-[oklch(0.59_0.035_245/0.22)] blur-[1px]" />

                            <span className="absolute bottom-[28%] left-[12%] h-[9%] w-[9%] rounded-full bg-[oklch(0.55_0.04_250/0.18)]" />

                            {/* Oyning o‘ng chetidagi soya */}
                            <span className="absolute inset-y-0 right-[-18%] w-[55%] rounded-full bg-[oklch(0.32_0.05_260/0.18)] blur-md" />
                        </div>
                    </div>

                    {/* Oy oldidan sekin o‘tadigan yupqa bulut */}
                    <div
                        className="moon-cloud absolute right-[-15%] top-[29%] z-30 h-24 w-[48%]"
                        style={{
                            animationDuration: '24s',
                            animationDirection: 'alternate',
                        }}
                    >
                        <div className="absolute inset-x-0 top-[34%] h-[38%] rounded-full bg-[oklch(0.48_0.04_255/0.2)] blur-xl" />

                        <div className="absolute left-[20%] top-[18%] h-[45%] w-[28%] rounded-full bg-[oklch(0.55_0.035_250/0.16)] blur-xl" />

                        <div className="absolute right-[22%] top-[24%] h-[40%] w-[25%] rounded-full bg-[oklch(0.43_0.045_260/0.18)] blur-xl" />
                    </div>
                </>
            )}

            {/* Tungi chuqurlik */}
            <div className="absolute inset-0 z-[5] bg-[radial-gradient(105%_100%_at_50%_45%,transparent_50%,oklch(0.035_0.02_265/0.66)_100%)]" />

            {mode === 'hero' && (
                <div className="absolute inset-x-0 bottom-0 z-40 h-32 bg-gradient-to-b from-transparent to-background" />
            )}
        </div>
    )
}
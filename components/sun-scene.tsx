type SunSceneProps = {
    mode?: 'page' | 'hero'
}

export function SunScene({ mode = 'hero' }: SunSceneProps) {
    return (
        <div
            aria-hidden="true"
            className={
                mode === 'hero'
                    ? 'pointer-events-none absolute inset-0 overflow-hidden'
                    : 'pointer-events-none fixed inset-0 -z-10 overflow-hidden'
            }
        >
            {/* Yorug‘ osmon */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.82_0.09_220)_0%,oklch(0.91_0.08_190)_48%,oklch(0.96_0.065_95)_100%)]" />

            {/* Aylanadigan quyosh nurlari */}
            {/* <div className="sun-rays absolute -right-[25%] -top-[40%] aspect-square w-[90vw] rounded-full bg-[repeating-conic-gradient(from_0deg,oklch(0.98_0.11_95/0.24)_0deg,transparent_12deg,transparent_28deg)] blur-sm" /> */}

            {/* Quyosh */}
            {/* <div
                className="sun-orb absolute right-[9%] top-[13%] h-28 w-28 rounded-full bg-[radial-gradient(circle_at_35%_30%,white_0%,oklch(0.94_0.16_95)_40%,oklch(0.79_0.18_65)_100%)] sm:h-40 sm:w-40"
                style={{
                    boxShadow:
                        '0 0 90px oklch(0.9 0.17 85 / 0.7)',
                }}
            /> */}

            {/* Uzoqdagi bulutlar */}
            <div
                className="hero-cloud absolute left-[-12%] top-[12%] h-[25%] w-[55%] rounded-full bg-white/25 blur-3xl"
                style={{
                    animation: 'cloud-drift 32s ease-in-out infinite alternate',
                }}
            />

            <div
                className="hero-cloud absolute right-[8%] top-[42%] h-[18%] w-[38%] rounded-full bg-white/20 blur-3xl"
                style={{
                    animation:
                        'cloud-drift 40s ease-in-out infinite alternate-reverse',
                }}
            />

            {/* Atmosfera yorug‘ligi */}
            {/* <div className="sun-haze absolute left-1/2 top-[42%] h-[45vh] w-[75vw] -translate-x-1/2 rounded-full bg-yellow-100/25 blur-[130px]" /> */}

            {mode === 'hero' && (
                <>
                    {/* Ufq va iliq aks */}
                    <div className="absolute inset-x-0 bottom-0 h-[25%] bg-gradient-to-t from-amber-100/55 via-yellow-100/15 to-transparent" />

                    <div className="absolute -bottom-[13%] left-[-10%] h-[23%] w-[70%] rounded-[50%] bg-amber-50/45 blur-2xl" />

                    <div className="absolute -bottom-[15%] right-[-15%] h-[25%] w-[75%] rounded-[50%] bg-yellow-100/35 blur-3xl" />
                </>
            )}

            {/* Chetlarni biroz chuqurlashtirish */}
            <div className="absolute inset-0 bg-[radial-gradient(110%_100%_at_50%_45%,transparent_55%,oklch(0.45_0.07_230/0.18)_100%)]" />

            {mode === 'hero' && (
                <div className="absolute right-[7%] top-[13%] h-28 w-28 sm:right-[9%] sm:h-40 sm:w-40">
                    {/* Nur ham aynan quyosh markazidan boshlanadi */}
                    <div className="absolute left-1/2 top-1/2 h-[560%] w-[560%] -translate-x-1/2 -translate-y-1/2">
                        <div className="sun-rays h-full w-full rounded-full bg-[repeating-conic-gradient(from_0deg,oklch(0.98_0.11_95/0.24)_0deg,transparent_12deg,transparent_28deg)] blur-sm" />
                    </div>

                    {/* Quyosh diski */}
                    <div
                        className="sun-orb relative z-10 h-full w-full rounded-full bg-[radial-gradient(circle_at_35%_30%,white_0%,oklch(0.94_0.16_95)_40%,oklch(0.79_0.18_65)_100%)]"
                        style={{
                            boxShadow:
                                '0 0 90px oklch(0.9 0.17 85 / 0.7)',
                        }}
                    />
                </div>
            )}
        </div>
    )
}
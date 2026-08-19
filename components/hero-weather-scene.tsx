'use client'

import { HeroScene } from '@/components/hero-scene'
import { SnowScene } from '@/components/snow-scene'
import { SunScene } from '@/components/sun-scene'
import { useWeatherTheme } from '@/components/weather-theme-provider'
import { CloudScene } from '@/components/cloud-scene'
import { MoonScene } from '@/components/moon-scene'

export function HeroWeatherScene() {
    const { theme } = useWeatherTheme()

    switch (theme) {
        case 'snow':
            return <SnowScene mode="hero" />

        case 'sun':
            return <SunScene mode="hero" />
        case 'clouds':
            return <CloudScene mode="hero" />
        case 'moon':
            return <MoonScene mode="hero" />
        default:
            return <HeroScene />
    }
}
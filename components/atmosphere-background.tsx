'use client'

import { RainBackground } from '@/components/rain-background'
import { SnowScene } from '@/components/snow-scene'
import { useWeatherTheme } from '@/components/weather-theme-provider'
import { SunScene } from '@/components/sun-scene'
import { CloudScene } from '@/components/cloud-scene'
import { MoonScene } from '@/components/moon-scene'

export function AtmosphereBackground() {
    const { theme } = useWeatherTheme()

    switch (theme) {
        case 'snow':
            return <SnowScene mode="page" />
        case 'sun':
            return <SunScene mode="page" />
        case 'clouds':
            return <CloudScene mode="page" />
        case 'moon':
            return <MoonScene mode="page" />
        default:
            return <RainBackground />
    }
}
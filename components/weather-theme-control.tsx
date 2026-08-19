'use client'

import {
  CloudRain,
  Snowflake,
  Sun,
  Cloud,
  Moon,
  type LucideIcon,
} from 'lucide-react'

import {
  useWeatherTheme,
  type WeatherTheme,
} from '@/components/weather-theme-provider'

type ThemeOption = {
  id: WeatherTheme
  label: string
  icon: LucideIcon
}

type WeatherThemeControlProps = {
  onSelect?: () => void
}

const themeOptions: ThemeOption[] = [
  {
    id: 'rain',
    label: 'Rain',
    icon: CloudRain,
  },
  {
    id: 'snow',
    label: 'Snow',
    icon: Snowflake,
  },
  {
    id: 'sun',
    label: 'Sun',
    icon: Sun,
  },
  {
    id: 'clouds',
    label: 'Clouds',
    icon: Cloud,
  },
  {
    id: 'moon',
    label: 'Moon',
    icon: Moon,
  },
]

export function WeatherThemeControl({
  onSelect,
}: WeatherThemeControlProps) {
  const { theme, setTheme } = useWeatherTheme()

  return (
    <div
      role="group"
      aria-label="Weather theme"
      className="flex w-full flex-wrap gap-2 rounded-2xl border border-border bg-card/80 p-2 backdrop-blur-xl md:w-auto md:flex-nowrap md:gap-0 md:rounded-full md:p-1"
    >
      {themeOptions.map((option) => {
        const Icon = option.icon
        const isActive = theme === option.id

        return (
          <button
            key={option.id}
            type="button"
            aria-label={`Use ${option.label} theme`}
            aria-pressed={isActive}
            onClick={() => {
              setTheme(option.id)
              onSelect?.()
            }}
            className={`flex grow basis-[30%] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2.5 text-xs font-medium transition-colors md:grow-0 md:basis-auto md:gap-2 md:rounded-full md:px-3 md:py-2 ${
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            />
            <span>{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

export const WEATHER_THEMES = [
  'rain',
  'snow',
  'sun',
  'clouds',
  'moon',
] as const

export type WeatherTheme = 
  (typeof WEATHER_THEMES)[number]




type WeatherThemeContextValue = {
  theme: WeatherTheme
  setTheme: (theme: WeatherTheme) => void
}

const WeatherThemeContext =
  createContext<WeatherThemeContextValue | null>(null)

const STORAGE_KEY = 'portfolio-weather-theme'

function isWeatherTheme(
  value: string | null,
): value is WeatherTheme {
  return (
    value !== null &&
    WEATHER_THEMES.some((theme) => theme === value)
  )
}

export function WeatherThemeProvider({
  children,
}: {
  children: ReactNode
}) {
  const [theme, setTheme] = useState<WeatherTheme>('rain')
  const [isReady, setIsReady] = useState(false)

useEffect(() => {
  const savedTheme = window.localStorage.getItem(STORAGE_KEY)

if (isWeatherTheme(savedTheme)) {
  setTheme(savedTheme)
}

  setIsReady(true)
}, [])

useEffect(() => {
  document.documentElement.dataset.weather = theme

  if (isReady) {
    window.localStorage.setItem(STORAGE_KEY, theme)
  }
}, [theme, isReady])

  return (
    <WeatherThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </WeatherThemeContext.Provider>
  )
}

export function useWeatherTheme() {
  const context = useContext(WeatherThemeContext)

  if (!context) {
    throw new Error(
      'useWeatherTheme must be used inside WeatherThemeProvider',
    )
  }

  return context
}
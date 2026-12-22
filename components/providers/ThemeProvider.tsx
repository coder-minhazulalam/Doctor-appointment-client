'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'

type Theme = 'medicare' | 'medicaredark'

const STORAGE_KEY = 'theme'

function systemPrefersDark(): boolean {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
}

function resolveTheme(saved: string | null): Theme {
  if (saved === 'medicaredark' || saved === 'medicare') return saved
  return systemPrefersDark() ? 'medicaredark' : 'medicare'
}

const ThemeCtx = createContext<{ theme: Theme; toggle: () => void }>({
  theme: 'medicare',
  toggle: () => {},
})

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('medicare')

  useEffect(() => {
    const apply = () => {
      const target = resolveTheme(localStorage.getItem(STORAGE_KEY))
      document.documentElement.setAttribute('data-theme', target)
      setTheme(target)
    }
    apply()

    // Follow the OS theme until the user picks a theme themselves.
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onSystemChange = () => {
      if (!localStorage.getItem(STORAGE_KEY)) apply()
    }
    mq.addEventListener('change', onSystemChange)
    return () => mq.removeEventListener('change', onSystemChange)
  }, [])

  const toggle = useCallback(() => {
    const current = document.documentElement.getAttribute('data-theme') === 'medicaredark'
      ? 'medicaredark'
      : 'medicare'
    const next = current === 'medicare' ? 'medicaredark' : 'medicare'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem(STORAGE_KEY, next)
  }, [])

  return <ThemeCtx.Provider value={{ theme, toggle }}>{children}</ThemeCtx.Provider>
}

export const useTheme = () => useContext(ThemeCtx)

import { m } from 'motion/react'
import { useTheme } from '../../contexts/ThemeContext'

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <m.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.92 }}
      className="theme-switch focus-ring"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span aria-hidden>{isDark ? 'Light' : 'Dark'}</span>
    </m.button>
  )
}

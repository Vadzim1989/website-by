import { ref, watch } from 'vue'

const THEME_STORAGE_KEY = 'app-theme'
const themes = {
  light: 'light',
  dark: 'dark',
}

const currentTheme = ref(themes.light)

const applyTheme = (theme) => {
  const root = document.documentElement
  root.setAttribute('data-theme', theme)
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}

const initTheme = () => {
  if (typeof window !== 'undefined') {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
    if (savedTheme && Object.values(themes).includes(savedTheme)) {
      currentTheme.value = savedTheme
      applyTheme(savedTheme)
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      currentTheme.value = prefersDark ? themes.dark : themes.light
      applyTheme(currentTheme.value)
    }
  }
}

if (typeof window !== 'undefined') {
  initTheme()
}

export function useTheme() {
  const toggleTheme = () => {
    currentTheme.value = currentTheme.value === themes.light ? themes.dark : themes.light
    applyTheme(currentTheme.value)
  }

  watch(currentTheme, (newTheme) => {
    applyTheme(newTheme)
  })

  return {
    currentTheme,
    toggleTheme,
  }
}

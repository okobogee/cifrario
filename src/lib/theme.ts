import { createContext } from "react"

export const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const

export type Theme = (typeof themes)[number]["value"]

const storageKey = "theme"

export const ThemeContext = createContext<{ theme: Theme; setTheme: (theme: Theme) => void }>({
  theme: "system",
  setTheme: () => {},
})

export function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(storageKey)
    return themes.find(({ value }) => value === stored)?.value ?? "system"
  } catch {
    return "system"
  }
}

export function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(storageKey, theme)
  } catch {
    return
  }
}

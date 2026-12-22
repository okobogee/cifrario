import { useEffect, useLayoutEffect, useState, type ReactNode } from "react"
import { readStoredTheme, storeTheme, ThemeContext } from "@/lib/theme"

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState(readStoredTheme)

  useLayoutEffect(() => {
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)")
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && systemDark.matches)
      document.documentElement.classList.toggle("dark", dark)
    }
    apply()
    systemDark.addEventListener("change", apply)
    return () => systemDark.removeEventListener("change", apply)
  }, [theme])

  useEffect(() => storeTheme(theme), [theme])

  return <ThemeContext value={{ theme, setTheme }}>{children}</ThemeContext>
}

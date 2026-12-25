import { useLayoutEffect, useState, type ReactNode } from 'react';
import { useSystemTheme } from '@/hooks/use-system-theme';
import { ThemeContext, type Theme } from '@/lib/theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemTheme = useSystemTheme();
  const [chosenTheme, setChosenTheme] = useState<Theme>();
  const theme = chosenTheme ?? systemTheme;

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  function toggleTheme() {
    setChosenTheme(theme === 'dark' ? 'light' : 'dark');
  }

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

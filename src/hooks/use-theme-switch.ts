import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';

export function useThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  return {
    label: isDark ? 'Switch to light theme' : 'Switch to dark theme',
    Icon: isDark ? Sun : Moon,
    toggleTheme,
  };
}

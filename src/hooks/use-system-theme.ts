import { useSyncExternalStore } from 'react';
import type { Theme } from '@/lib/theme';

const darkQuery = '(prefers-color-scheme: dark)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(darkQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

const readSystemTheme = (): Theme => (window.matchMedia(darkQuery).matches ? 'dark' : 'light');

export const useSystemTheme = () => useSyncExternalStore(subscribe, readSystemTheme);

import { useMediaQuery } from '@/hooks/use-media-query';
import type { Theme } from '@/lib/theme';

export const useSystemTheme = (): Theme => (useMediaQuery('(prefers-color-scheme: dark)') ? 'dark' : 'light');

import { useMediaQuery } from '@/hooks/use-media-query';

// The same width as the desktop breakpoint in index.css.
export const useIsDesktop = () => useMediaQuery('(min-width: 53.75rem)');

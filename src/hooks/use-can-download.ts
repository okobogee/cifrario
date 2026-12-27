import { useIsOnline } from '@/hooks/use-is-online';
import { useMediaQuery } from '@/hooks/use-media-query';
import { isOfflineCopy } from '@/lib/header-links';

export function useCanDownload() {
  const isInstalled = useMediaQuery('(display-mode: standalone)');
  const isOnline = useIsOnline();
  // Offline, the page loads from the service worker's cache, but the browser cannot download it from there.
  return import.meta.env.PROD && !isOfflineCopy && !isInstalled && isOnline;
}

import { isOfflineCopy } from '@/lib/header-links';

export function registerServiceWorker() {
  if (import.meta.env.PROD && !isOfflineCopy && 'serviceWorker' in navigator)
    navigator.serviceWorker.register('service-worker.js');
}

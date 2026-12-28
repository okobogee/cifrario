import { useSyncExternalStore } from 'react';
import { isGuideHash, watchGuideHash } from '@/lib/guide-hash';

export const useIsGuideOpen = () => useSyncExternalStore(watchGuideHash, isGuideHash);

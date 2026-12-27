import { useEffect, useRef } from 'react';
import { desktopQuery } from '@/hooks/use-is-desktop';

export function useScrollIntoView<Target extends HTMLElement = HTMLDivElement>(
  trigger: unknown,
  block: ScrollLogicalPosition = 'start',
) {
  const ref = useRef<Target>(null);
  useEffect(() => {
    if (!trigger || window.matchMedia(desktopQuery).matches) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ref.current?.scrollIntoView({ block, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [trigger, block]);
  return ref;
}

import { useEffect, useRef } from 'react';

export function useScrollIntoView<Target extends HTMLElement = HTMLDivElement>(trigger: unknown) {
  const ref = useRef<Target>(null);
  useEffect(() => {
    if (!trigger) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ref.current?.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [trigger]);
  return ref;
}

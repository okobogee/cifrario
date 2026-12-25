import { useEffect, useRef } from 'react';

export function useScrollIntoView<Target extends HTMLElement = HTMLDivElement>(trigger: unknown) {
  const ref = useRef<Target>(null);
  useEffect(() => {
    if (trigger) ref.current?.scrollIntoView({ block: 'nearest' });
  }, [trigger]);
  return ref;
}

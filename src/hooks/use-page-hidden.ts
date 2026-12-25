import { useEffect } from 'react';

export function usePageHidden(onHidden: () => void) {
  useEffect(() => {
    const handleChange = () => document.hidden && onHidden();
    document.addEventListener('visibilitychange', handleChange);
    return () => document.removeEventListener('visibilitychange', handleChange);
  }, [onHidden]);
}

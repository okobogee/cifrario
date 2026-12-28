import { openGuide } from '@/lib/guide-hash';
import { linkClass } from '@/lib/link-class';

export function GuideLink() {
  return (
    <button type="button" className={`cursor-pointer ${linkClass}`} onClick={openGuide}>
      How it works
    </button>
  );
}

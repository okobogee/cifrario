import { useRef, useState } from 'react';
import { GuideSheet } from '@/components/guide/guide-sheet';
import { linkClass } from '@/lib/link-class';

export function GuideLink() {
  const [open, setOpen] = useState(false);
  const linkRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={linkRef} type="button" className={`cursor-pointer ${linkClass}`} onClick={() => setOpen(true)}>
        How it works
      </button>
      <GuideSheet open={open} onOpenChange={setOpen} finalFocus={linkRef} />
    </>
  );
}

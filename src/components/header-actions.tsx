import { useRef, useState } from 'react';
import { DonateDialog } from '@/components/donate-dialog';
import { GuideSheet } from '@/components/guide/guide-sheet';
import { HeaderButtons } from '@/components/header-buttons';
import { HeaderMenu } from '@/components/header-menu';
import { useIsDesktop } from '@/hooks/use-is-desktop';

export function HeaderActions() {
  const [guideOpen, setGuideOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const isDesktop = useIsDesktop();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const openGuide = () => setGuideOpen(true);
  const openDonate = () => setDonateOpen(true);
  return (
    <div className="col-start-2 row-start-1 -my-2.5 flex gap-1 justify-self-end desktop:col-start-3 desktop:row-span-2 desktop:row-start-1 desktop:my-0 print:hidden">
      {isDesktop ? (
        <HeaderButtons onOpenGuide={openGuide} onOpenDonate={openDonate} />
      ) : (
        <HeaderMenu buttonRef={menuButtonRef} onOpenGuide={openGuide} onOpenDonate={openDonate} />
      )}
      {/* Rendered outside the layout switch: printing can switch the layout, which must not close the guide. */}
      <GuideSheet open={guideOpen} onOpenChange={setGuideOpen} finalFocus={menuButtonRef} />
      <DonateDialog open={donateOpen} onOpenChange={setDonateOpen} finalFocus={menuButtonRef} />
    </div>
  );
}

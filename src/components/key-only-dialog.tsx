import { useRef, useState } from 'react';
import { GuideSheet } from '@/components/guide/guide-sheet';
import { KeyForm } from '@/components/key-form';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { linkClass } from '@/lib/link-class';
import { useIsDesktop } from '@/hooks/use-is-desktop';
import { useKeyGeneration } from '@/hooks/use-key-generation';

const title = 'Key Only';
// The pseudo-element makes the tap area larger than the button, which has to fit the label row.
const trigger = (
  <Button variant="outline" size="xs" className="relative after:absolute after:-inset-x-1 after:-inset-y-2" />
);

export function KeyOnlyDialog() {
  const isDesktop = useIsDesktop();
  const generation = useKeyGeneration();
  const [open, setOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const guideLinkRef = useRef<HTMLButtonElement>(null);

  const description = (
    <>
      For encrypting by hand, so you never need to enter your Plaintext on this device. See{' '}
      <button
        ref={guideLinkRef}
        type="button"
        className={`cursor-pointer ${linkClass}`}
        onClick={() => setGuideOpen(true)}
      >
        How it works
      </button>{' '}
      for the steps.
    </>
  );
  // Inside the dialog or drawer, so it opens on top and the Key is kept.
  const guide = <GuideSheet open={guideOpen} onOpenChange={setGuideOpen} finalFocus={guideLinkRef} />;

  // After the closing animation, so the Key doesn't vanish while still on screen.
  function discardWhenClosed(isOpen: boolean) {
    if (!isOpen) generation.discard();
  }

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen} onOpenChangeComplete={discardWhenClosed} disablePointerDismissal>
        <DialogTrigger render={trigger}>{title}</DialogTrigger>
        <DialogContent className="max-h-[90dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription className="text-xs">{description}</DialogDescription>
          </DialogHeader>
          <KeyForm generation={generation} />
          {guide}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={discardWhenClosed}
      disablePointerDismissal
      showSwipeHandle
    >
      <DrawerTrigger render={trigger}>{title}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription className="text-xs text-wrap">{description}</DrawerDescription>
        </DrawerHeader>
        <div className="min-h-0 overflow-y-auto p-4">
          <KeyForm generation={generation} />
        </div>
        <DrawerFooter className="pt-4">
          <DrawerClose render={<Button size="lg" />}>Close</DrawerClose>
        </DrawerFooter>
        {guide}
      </DrawerContent>
    </Drawer>
  );
}

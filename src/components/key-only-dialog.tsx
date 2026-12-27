import { useState, type ReactNode } from 'react';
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
import { useIsDesktop } from '@/hooks/use-is-desktop';
import { useKeyGeneration } from '@/hooks/use-key-generation';
import { linkClass } from '@/lib/link-class';

const title = 'Generate key only';
const triggerLabel = 'Generate a key only';
const trigger = <button type="button" className={`cursor-pointer ${linkClass}`} />;

// The guide link is passed in, as the guide itself opens this dialog.
export function KeyOnlyDialog({ guideLink }: { guideLink?: ReactNode }) {
  const isDesktop = useIsDesktop();
  const generation = useKeyGeneration();
  const [open, setOpen] = useState(false);

  const description = (
    <>
      For encrypting by hand, if you prefer not to enter your text in this app.
      {guideLink && <> See {guideLink}.</>}
    </>
  );

  // After the closing animation, so the key doesn't vanish while still on screen.
  function discardWhenClosed(isOpen: boolean) {
    if (!isOpen) generation.discard();
  }

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen} onOpenChangeComplete={discardWhenClosed} disablePointerDismissal>
        <DialogTrigger render={trigger}>{triggerLabel}</DialogTrigger>
        <DialogContent className="max-h-[90dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription className="text-xs">{description}</DialogDescription>
          </DialogHeader>
          <KeyForm generation={generation} />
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
      <DrawerTrigger render={trigger}>{triggerLabel}</DrawerTrigger>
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
      </DrawerContent>
    </Drawer>
  );
}

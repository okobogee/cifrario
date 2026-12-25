import type { RefObject } from 'react';
import { DonationList } from '@/components/donation-list';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { useMediaQuery } from '@/hooks/use-media-query';

const title = 'Support Cifrario Text';
const description =
  'Cifrario Text is free and open source. If you find it useful, please consider donating to support its development.';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  finalFocus: RefObject<HTMLButtonElement | null>;
};

export function DonateDialog({ open, onOpenChange, finalFocus }: Props) {
  const isDesktop = useMediaQuery('(min-width: 860px)');

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-[405px]">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription className="text-xs">{description}</DialogDescription>
          </DialogHeader>
          <DonationList />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
      <DrawerContent finalFocus={finalFocus}>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription className="text-xs text-wrap">{description}</DrawerDescription>
        </DrawerHeader>
        <div className="min-h-0 overflow-y-auto p-4">
          <DonationList />
        </div>
        <DrawerFooter className="pt-4">
          <DrawerClose render={<Button size="lg" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

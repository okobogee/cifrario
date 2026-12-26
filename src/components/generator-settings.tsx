import { SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { GeneratorFields, type GeneratorFieldsProps } from '@/components/generator-fields';
import { IconTooltip } from '@/components/icon-tooltip';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { InputGroupButton } from '@/components/ui/input-group';
import { useIsDesktop } from '@/hooks/use-is-desktop';

const title = 'Generator Settings';
const trigger = <InputGroupButton size="icon-sm" aria-label={title} />;

export function GeneratorSettings(props: GeneratorFieldsProps) {
  const [open, setOpen] = useState(false);
  const isDesktop = useIsDesktop();

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <IconTooltip label={title}>
          <DialogTrigger render={trigger}>
            <SlidersHorizontal />
          </DialogTrigger>
        </IconTooltip>
        <DialogContent className="max-h-[90dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>
          <GeneratorFields {...props} />
          <DialogFooter>
            <DialogClose render={<Button size="lg" />}>Done</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
      <IconTooltip label={title}>
        <DrawerTrigger render={trigger}>
          <SlidersHorizontal />
        </DrawerTrigger>
      </IconTooltip>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
        </DrawerHeader>
        <div className="min-h-0 overflow-y-auto p-4">
          <GeneratorFields {...props} />
        </div>
        <DrawerFooter className="pt-4">
          <DrawerClose render={<Button size="lg" />}>Done</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

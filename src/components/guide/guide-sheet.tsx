import { useRef, type RefObject } from 'react';
import { GuideContent } from '@/components/guide/guide-content';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { linkClass } from '@/lib/link-class';

const columnClass = 'mx-auto w-full max-w-[440px] desktop:max-w-[1024px] print:max-w-none';
const gutterClass = '[scrollbar-gutter:stable_both-edges] print:overflow-visible print:[scrollbar-gutter:auto]';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  finalFocus: RefObject<HTMLButtonElement | null>;
};

export function GuideSheet({ open, onOpenChange, finalFocus }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="gap-0 bg-background data-[side=bottom]:h-dvh data-[side=bottom]:border-0 print:static print:h-auto print:shadow-none [&>button]:right-3"
        initialFocus={scrollRef}
        finalFocus={finalFocus}
      >
        <div className="shrink-0 border-b print:border-b-0">
          <SheetHeader className={`${columnClass} px-5 py-4.5 desktop:px-8 print:px-0`}>
            <SheetTitle className="text-xl font-semibold">
              <span className="hidden print:inline">Cifrario Text · </span>How it works
            </SheetTitle>
          </SheetHeader>
        </div>
        <div
          ref={scrollRef}
          tabIndex={-1}
          className={`min-h-0 flex-1 overflow-y-auto outline-none print:p-px ${gutterClass}`}
        >
          <div className={`${columnClass} flex flex-col gap-6 px-5 py-6 desktop:px-8 print:px-0`}>
            <div className="flex flex-col gap-2">
              <SheetDescription>
                Cifrario Text uses a{' '}
                <a
                  href="https://en.wikipedia.org/wiki/One-time_pad"
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  one-time pad
                </a>{' '}
                to split your text into a key and cipher. It is ideal for passwords and recovery codes. Store the key
                and cipher separately, and combine them when you need your text back, either in the app or with pen and
                paper.
              </SheetDescription>
              <p>Everything runs on your device. Nothing you enter is saved or sent anywhere.</p>
            </div>
            <GuideContent />
            <p className="text-center text-xs text-muted-foreground">Version {__APP_VERSION__}</p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

import { useRef, type RefObject } from 'react';
import { GuideContent } from '@/components/guide/guide-content';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';

const columnClass = 'mx-auto w-full max-w-[440px] min-[860px]:max-w-[1024px] print:max-w-none';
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
        className="gap-0 data-[side=bottom]:h-dvh data-[side=bottom]:border-0 print:static print:h-auto print:shadow-none [&>button]:right-3"
        initialFocus={scrollRef}
        finalFocus={finalFocus}
      >
        <div className="shrink-0 border-b print:border-b-0">
          <SheetHeader className={`${columnClass} px-5 py-4.5 min-[860px]:px-8 print:px-0`}>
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
          <div className={`${columnClass} flex flex-col gap-6 px-5 py-6 min-[860px]:px-8 print:px-0`}>
            <SheetDescription>
              Cifrario Text encrypts your text with a{' '}
              <a
                href="https://en.wikipedia.org/wiki/One-time_pad"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-foreground"
              >
                one-time pad
              </a>
              . Each character becomes three digits, and a random Key turns them into the Cipher using modulo 10
              arithmetic: digits wrap around between 9 and 0. You need both the Cipher and the Key to get your text
              back. Pen and paper is enough.
            </SheetDescription>
            <GuideContent />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

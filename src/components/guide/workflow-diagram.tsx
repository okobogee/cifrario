import { ArrowDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { cipher, key, plaintext, plaintextDigits } from '@/lib/guide-example';
import { decryptDigits } from '@/lib/pad/combine-digits';
import { splitIntoGroups } from '@/lib/pad/split-into-groups';

const formatDigits = (digits: string) => splitIntoGroups(digits).join(' ');

function Value({ label, value, className = '' }: { label: string; value: string; className?: string }) {
  return (
    <div className={`rounded-lg px-2 py-1.5 text-center print:px-1.5 ${className}`}>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="font-mono text-sm whitespace-nowrap tabular-nums desktop:text-base print:text-xs">{value}</div>
    </div>
  );
}

function Step({ label, className = 'flex' }: { label: string; className?: string }) {
  return (
    <div
      className={`items-center justify-center gap-2 text-center text-xs text-muted-foreground desktop:flex desktop:flex-1 desktop:flex-col desktop:gap-1 print:flex print:flex-1 print:flex-col print:gap-1 ${className}`}
    >
      <ArrowDown aria-hidden className="size-4 shrink-0 desktop:-rotate-90 print:-rotate-90" />
      {label}
    </div>
  );
}

// One box on phones. From the desktop width, its parts join the surrounding row.
function Pair({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-lg border px-4 desktop:contents print:contents">{children}</div>
  );
}

export function WorkflowDiagram() {
  const wideBorder = 'desktop:border print:border';
  return (
    <div className="flex flex-col items-center gap-2 desktop:flex-row print:flex-row print:gap-1">
      <Pair>
        <Value label="Plaintext" value={plaintext} className={wideBorder} />
        <Step label="ASCII codes" className="hidden" />
        <Value label="Digits" value={formatDigits(plaintextDigits)} className={wideBorder} />
      </Pair>
      <Step label="Subtract a random Key" />
      <div className="flex flex-wrap justify-center gap-1.5 text-center desktop:flex-col print:flex-col">
        <Value
          label="Cipher"
          value={formatDigits(cipher)}
          className="border bg-muted [&>div:first-child]:text-foreground/70"
        />
        <Value
          label="Key"
          value={formatDigits(key)}
          className="border bg-muted [&>div:first-child]:text-foreground/70"
        />
        <span className="w-full text-xs text-muted-foreground">Store them apart</span>
      </div>
      <Step label="Add them to decrypt" />
      <Pair>
        <Value label="Digits" value={formatDigits(decryptDigits(cipher, key))} className={wideBorder} />
        <Step label="ASCII table" className="hidden" />
        <Value label="Plaintext" value={plaintext} className={wideBorder} />
      </Pair>
    </div>
  );
}

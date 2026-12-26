import { ArrowDown } from 'lucide-react';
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

function Step({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 text-center text-xs text-muted-foreground desktop:flex-1 print:flex-1">
      <ArrowDown aria-hidden className="size-4 shrink-0 desktop:-rotate-90 print:-rotate-90" />
      {label}
    </div>
  );
}

export function WorkflowDiagram() {
  return (
    <div className="flex flex-col items-center gap-2 desktop:flex-row print:flex-row print:gap-1">
      <Value label="Plaintext" value={plaintext} className="border" />
      <Step label="ASCII codes" />
      <Value label="Digits" value={formatDigits(plaintextDigits)} className="border" />
      <Step label="Subtract a random Key" />
      <div className="flex flex-col gap-1.5 text-center">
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
        <span className="text-xs text-muted-foreground">Store them apart</span>
      </div>
      <Step label="Add them to decrypt" />
      <Value label="Digits" value={formatDigits(decryptDigits(cipher, key))} className="border" />
      <Step label="ASCII table" />
      <Value label="Plaintext" value={plaintext} className="border" />
    </div>
  );
}

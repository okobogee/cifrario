import { ArrowDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { cipher, key, plaintext, plaintextDigits } from '@/lib/guide-example';
import { decryptDigits } from '@/lib/pad/combine-digits';
import { splitIntoGroups } from '@/lib/pad/split-into-groups';

const formatDigits = (digits: string) => splitIntoGroups(digits).join(' ');

function Value({ label, value, stored }: { label: string; value: string; stored?: boolean }) {
  return (
    <div className={`w-28 rounded-lg border py-1.5 text-center desktop:w-30 print:w-26 ${stored ? 'bg-muted' : ''}`}>
      <div className={`text-xs ${stored ? 'text-foreground/70' : 'text-muted-foreground'}`}>{label}</div>
      <div className="font-mono text-sm whitespace-nowrap tabular-nums print:text-xs">{value}</div>
    </div>
  );
}

function Connector({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-11 flex-col items-center justify-center text-center text-xs text-muted-foreground desktop:h-auto desktop:flex-1 print:h-auto print:flex-1">
      {children}
    </div>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <Connector>
      <ArrowDown aria-hidden className="size-4 shrink-0 desktop:-rotate-90 print:-rotate-90" />
      {label}
    </Connector>
  );
}

function Operator({ symbol }: { symbol: string }) {
  return (
    <Connector>
      <span className="text-xl text-foreground">{symbol}</span>
    </Connector>
  );
}

function Sequence({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="mb-2 text-center font-medium desktop:text-left print:text-left">{title}</h4>
      <div className="flex flex-col items-center desktop:flex-row print:flex-row">{children}</div>
    </div>
  );
}

export function WorkflowDiagram() {
  return (
    <div className="grid grid-cols-2 gap-2 desktop:grid-cols-1 desktop:gap-5 print:grid-cols-1 print:gap-3">
      <Sequence title="Encrypt">
        <Value label="Text" value={plaintext} />
        <Arrow label="ASCII codes" />
        <Value label="Digits" value={formatDigits(plaintextDigits)} />
        <Operator symbol="−" />
        <Value label="Random key" value={formatDigits(key)} stored />
        <Operator symbol="=" />
        <Value label="Cipher" value={formatDigits(cipher)} stored />
      </Sequence>
      <Sequence title="Decrypt">
        <Value label="Cipher" value={formatDigits(cipher)} stored />
        <Operator symbol="+" />
        <Value label="Key" value={formatDigits(key)} stored />
        <Operator symbol="=" />
        <Value label="Digits" value={formatDigits(decryptDigits(cipher, key))} />
        <Arrow label="ASCII table" />
        <Value label="Text" value={plaintext} />
      </Sequence>
    </div>
  );
}

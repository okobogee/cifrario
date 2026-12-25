import { ExampleTable } from '@/components/guide/example-table';
import { Separator } from '@/components/ui/separator';
import { cipher, key, plaintext, plaintextDigits } from '@/lib/guide-example';
import { decryptDigits } from '@/lib/pad/combine-digits';
import { splitIntoGroups } from '@/lib/pad/split-into-groups';

type Props = { title: string; rows: [string, string[]][]; note: string };

function Example({ title, rows, note }: Props) {
  return (
    <div className="grid content-start gap-2">
      <Separator className="mb-2" />
      <h4 className="font-medium">{title}</h4>
      <ExampleTable rows={rows} />
      <p className="text-muted-foreground">{note}</p>
    </div>
  );
}

export function EncryptExample() {
  return (
    <Example
      title={`Example: encrypt “${plaintext}”`}
      rows={[
        ['', [...plaintext]],
        ['Plaintext', splitIntoGroups(plaintextDigits)],
        ['Key', splitIntoGroups(key)],
        ['Cipher', splitIntoGroups(cipher)],
      ]}
      note="First digit of “i”: 1 − 9 is below zero, so work out 11 − 9 = 2."
    />
  );
}

export function DecryptExample() {
  return (
    <Example
      title="Example: decrypt it"
      rows={[
        ['Cipher', splitIntoGroups(cipher)],
        ['Key', splitIntoGroups(key)],
        ['Plaintext', splitIntoGroups(decryptDigits(cipher, key))],
        ['', [...plaintext]],
      ]}
      note="First digit of “i”: 2 + 9 = 11, so keep 1."
    />
  );
}

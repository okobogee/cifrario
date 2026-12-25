import { ExampleTable } from '@/components/guide/example-table';
import { cipher, key, plaintext } from '@/lib/guide-example';
import { decryptDigits } from '@/lib/pad/combine-digits';
import { splitIntoGroups } from '@/lib/pad/split-into-groups';

export function DecryptExample() {
  return (
    <div className="grid content-start gap-2">
      <h3 className="font-medium">Example: “{plaintext}”</h3>
      <ExampleTable
        rows={[
          ['', [...plaintext]],
          ['Cipher', splitIntoGroups(cipher)],
          ['Key', splitIntoGroups(key)],
          ['Plaintext', splitIntoGroups(decryptDigits(cipher, key))],
        ]}
      />
      <p className="text-muted-foreground desktop:max-lg:min-h-[2lh] print:min-h-[2lh]">
        First digit of “i”: 2 + 9 = 11, so keep 1.
      </p>
    </div>
  );
}

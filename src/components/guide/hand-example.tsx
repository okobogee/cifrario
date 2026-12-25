import { ExampleTable } from '@/components/guide/example-table';
import { cipher, key, plaintext, plaintextDigits } from '@/lib/guide-example';
import { splitIntoGroups } from '@/lib/pad/split-into-groups';

export function HandExample() {
  return (
    <div className="grid content-start gap-2">
      <h4 className="font-medium">Example: “{plaintext}”</h4>
      <ExampleTable
        rows={[
          ['', [...plaintext]],
          ['Plaintext', splitIntoGroups(plaintextDigits)],
          ['Key', splitIntoGroups(key)],
          ['Cipher', splitIntoGroups(cipher)],
        ]}
      />
      <p className="text-muted-foreground">
        First digit of “i”: 1 − 9 is below zero, so work out 11 − 9 = 2. To decrypt, 2 + 9 = 11, so keep 1.
      </p>
    </div>
  );
}

import { AsciiTable } from '@/components/guide/ascii-table';
import { ChecksumExample } from '@/components/guide/checksum-example';
import { GuideCard } from '@/components/guide/guide-card';
import { GuideColumn } from '@/components/guide/guide-column';
import { DecryptExample, EncryptExample } from '@/components/guide/guide-example';

const encryptSteps = [
  'Write each character as its 3-digit code from the ASCII table at the bottom.',
  'Get one random digit (0–9) for each digit of the Plaintext. This is your Key.',
  'Subtract the Key from the Plaintext, digit by digit. If the Plaintext digit is smaller, add 10 to it first. This is your Cipher.',
];

const decryptSteps = [
  'Add the Cipher and Key, digit by digit, keeping only the last digit.',
  'Split into groups of 3 and look up each one.',
];

export function GuideContent() {
  return (
    <div className="grid grid-cols-1 gap-4 leading-relaxed">
      <div className="grid grid-cols-1 gap-4 min-[860px]:grid-cols-2 print:grid-cols-2">
        <GuideColumn
          title="Encrypt by hand"
          description="The Encrypt tab can do these steps for you."
          steps={encryptSteps}
        >
          <EncryptExample />
        </GuideColumn>
        <GuideColumn
          title="Decrypt by hand"
          description="The Decrypt tab can do these steps for you."
          steps={decryptSteps}
        >
          <DecryptExample />
        </GuideColumn>
      </div>
      <GuideCard title="Keep it safe">
        <ul className="grid list-disc gap-2 pl-5">
          <li>Use each Key once. Get its digits from a secure random generator, never make them up.</li>
          <li>Store the Cipher and Key apart.</li>
          <li>After encrypting by hand, destroy your working notes.</li>
          <li>
            To check a copy, add its 3-digit groups. The last three digits of the total are the checksum. It catches any
            single wrong digit, but not groups in the wrong order.
            <ChecksumExample />
          </li>
        </ul>
      </GuideCard>
      <GuideCard title="Character codes (ASCII)">
        <AsciiTable />
      </GuideCard>
    </div>
  );
}

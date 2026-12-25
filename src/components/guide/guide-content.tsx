import { AsciiTable } from '@/components/guide/ascii-table';
import { ChecksumExample } from '@/components/guide/checksum-example';
import { GuideCard } from '@/components/guide/guide-card';
import { HandExample } from '@/components/guide/hand-example';
import { WorkflowDiagram } from '@/components/guide/workflow-diagram';

const handSteps = [
  'Write each character as its 3-digit code from the ASCII table below.',
  'Get one random digit (0–9) for each of those digits. This is your Key.',
  'Subtract the Key, digit by digit, adding 10 when the result is below zero. This is your Cipher.',
  'To decrypt, add the Cipher and Key digit by digit, keep only the last digit, and look up each group of 3.',
];

export function GuideContent() {
  return (
    <div className="grid grid-cols-1 gap-4 leading-relaxed">
      <GuideCard title="Overview">
        <WorkflowDiagram />
      </GuideCard>
      <GuideCard title="By hand">
        <div className="grid gap-6 desktop:grid-cols-2 print:grid-cols-2">
          <ol className="grid list-decimal content-start gap-2 pl-5">
            {handSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <HandExample />
        </div>
      </GuideCard>
      <GuideCard title="Keep it safe">
        <ul className="grid list-disc gap-2 pl-5">
          <li>Use each Key once, and never make up its digits yourself.</li>
          <li>After encrypting by hand, destroy your working notes.</li>
          <li>After pasting, copy something else to replace the clipboard. Clipboard history may still keep it.</li>
        </ul>
        <p className="mt-4">
          Checksum: add up the 3-digit groups of the Cipher or Key and keep the last three digits, as in{' '}
          <ChecksumExample />. It won’t catch swapped groups.
        </p>
      </GuideCard>
      <GuideCard title="Character codes (ASCII)">
        <p className="mb-4">This is the standard ASCII table. You can find it anywhere on the internet.</p>
        <AsciiTable />
      </GuideCard>
    </div>
  );
}

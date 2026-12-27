import { AsciiTable } from '@/components/guide/ascii-table';
import { ChecksumExample } from '@/components/guide/checksum-example';
import { DecryptExample } from '@/components/guide/decrypt-example';
import { EncryptExample } from '@/components/guide/encrypt-example';
import { GuideCard } from '@/components/guide/guide-card';
import { HandSection } from '@/components/guide/hand-section';
import { WorkflowDiagram } from '@/components/guide/workflow-diagram';
import { KeyOnlyDialog } from '@/components/key-only-dialog';

const encryptSteps = [
  'Write each character as its 3-digit code from the ASCII table below.',
  <>
    Get one random digit (0–9) for each of those digits. This is your key. <KeyOnlyDialog /> can make them for you.
  </>,
  'Subtract the key, digit by digit, adding 10 when the result is below zero. This is your cipher.',
];

const decryptSteps = [
  'Add the key and cipher, digit by digit, and keep only the last digit of each sum.',
  'Split the result into groups of 3 and look up each group in the ASCII table below.',
];

export function GuideContent() {
  return (
    <div className="grid grid-cols-1 gap-4 leading-relaxed">
      <GuideCard title="Overview">
        <WorkflowDiagram />
      </GuideCard>
      <div className="grid gap-4 desktop:grid-cols-2 print:grid-cols-2">
        <GuideCard title="Encrypt by hand">
          <HandSection steps={encryptSteps}>
            <EncryptExample />
          </HandSection>
        </GuideCard>
        <GuideCard title="Decrypt by hand">
          <HandSection steps={decryptSteps}>
            <DecryptExample />
          </HandSection>
        </GuideCard>
      </div>
      <GuideCard title="Keep it safe">
        <ul className="grid list-disc gap-2 pl-5">
          <li>Losing either the key or the cipher means losing your text.</li>
          <li>Use each key for one text only. Never make up a key yourself; make sure it is randomly generated.</li>
          <li>The key and the cipher each reveal how long your text is.</li>
          <li>
            After encrypting or decrypting by hand, destroy your notes and calculations so that no one can recover your
            text from them.
          </li>
          <li>
            The clipboard does not clear automatically. After copying something sensitive, such as the key or cipher,
            copy something else. Watch for clipboard history apps.
          </li>
        </ul>
        <p className="mt-4">
          Checksum: add up the 3-digit groups of the key or cipher and keep the last three digits. For example,{' '}
          <ChecksumExample />. It helps confirm that the digits were copied correctly, but not that the groups are in
          the right order.
        </p>
      </GuideCard>
      <GuideCard title="Character codes (ASCII)">
        <p className="mb-4">This is the standard ASCII table. You can find it anywhere on the internet.</p>
        <AsciiTable />
      </GuideCard>
    </div>
  );
}

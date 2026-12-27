import { cipher } from '@/lib/guide-example';
import { calculateChecksum, sumGroups } from '@/lib/pad/calculate-checksum';
import { splitIntoGroups } from '@/lib/pad/split-into-groups';

export function ChecksumExample() {
  return (
    <>
      <span className="font-mono whitespace-nowrap">
        {splitIntoGroups(cipher).join(' + ')} = {sumGroups(cipher)}
      </span>
      , so the checksum is <span className="font-mono">{calculateChecksum(cipher)}</span>
    </>
  );
}

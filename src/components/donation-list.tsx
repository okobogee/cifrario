import { CopyButton } from '@/components/copy-button';
import { donationAddresses } from '@/lib/donation-addresses';

export function DonationList() {
  return (
    <ul className="flex flex-col gap-4">
      {donationAddresses.map(({ coin, address }) => (
        <li key={coin} className="grid grid-cols-[1fr_auto] items-center gap-x-3">
          <p className="text-sm font-medium">{coin}</p>
          <div className="-my-1.5">
            <CopyButton value={address} label={`${coin} address`} />
          </div>
          {/* Spans both columns: the address needs the full width. */}
          <p className="col-span-2 mt-1 font-mono text-xs break-all text-muted-foreground">{address}</p>
        </li>
      ))}
    </ul>
  );
}

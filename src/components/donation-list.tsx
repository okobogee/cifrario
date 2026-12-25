import { CopyButton } from '@/components/copy-button';
import { donationAddresses } from '@/lib/donation-addresses';

export function DonationList() {
  return (
    <ul className="flex flex-col gap-4">
      {donationAddresses.map(({ coin, address }) => (
        <li key={coin} className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{coin}</p>
            <p className="font-mono text-xs break-all text-muted-foreground">{address}</p>
          </div>
          <CopyButton value={address} label={`${coin} address`} />
        </li>
      ))}
    </ul>
  );
}

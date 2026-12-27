import { CopyButton } from '@/components/copy-button';
import { donationAddresses } from '@/lib/donation-addresses';

export function DonationList() {
  return (
    <ul className="flex flex-col gap-4">
      {donationAddresses.map(({ coin, address }) => (
        <li key={coin} className="grid grid-cols-[1fr_auto] items-center gap-x-3">
          <p className="text-sm font-medium">{coin}</p>
          <div className="-my-1.5 desktop:row-span-2 desktop:my-0">
            <CopyButton value={address} label={`${coin} address`} />
          </div>
          {/* Below the copy button on narrow screens, where the address needs the full width. */}
          <p className="col-span-2 mt-1 font-mono text-xs break-all text-muted-foreground desktop:col-span-1">
            {address}
          </p>
        </li>
      ))}
    </ul>
  );
}

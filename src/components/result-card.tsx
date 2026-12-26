import { CopyButton } from '@/components/copy-button';
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { calculateChecksum } from '@/lib/pad/calculate-checksum';
import { splitIntoGroups } from '@/lib/pad/split-into-groups';

type Props = { title: string; digits: string; outdated: boolean; className: string };

export function ResultCard({ title, digits, outdated, className }: Props) {
  const checksum = calculateChecksum(digits);
  const groups = splitIntoGroups(digits);
  return (
    <Card size="sm" className={`print:break-inside-avoid print:last:break-before-page ${className}`}>
      <CardHeader>
        <CardTitle className="text-sm">{title}</CardTitle>
        <CardAction className="-translate-y-1.5">
          <CopyButton value={groups.join(' ')} label={title.toLowerCase()} disabled={outdated} />
        </CardAction>
      </CardHeader>
      <CardContent className="-mb-1 max-h-[10lh] min-h-12 overflow-y-auto row-stripes font-mono text-base leading-7 [word-spacing:calc(1rem-1ch)] md:text-sm md:leading-6 print:max-h-none">
        {groups.join(' ')}
      </CardContent>
      <CardFooter className="justify-between border-t">
        <p className="font-medium text-muted-foreground">
          Checksum <span className="ml-2 font-mono text-base font-normal text-foreground md:text-sm">{checksum}</span>
        </p>
        <CopyButton value={checksum} label={`${title.toLowerCase()} checksum`} disabled={outdated} />
      </CardFooter>
    </Card>
  );
}

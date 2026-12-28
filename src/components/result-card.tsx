import { CopyButton } from '@/components/copy-button';
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { calculateChecksum } from '@/lib/pad/calculate-checksum';
import { splitIntoGroups } from '@/lib/pad/split-into-groups';

type Props = { title: string; digits: string; outdated: boolean; className?: string; heightClass?: string };

export function ResultCard({ title, digits, outdated, className = '', heightClass = 'max-h-[10.5lh]' }: Props) {
  const checksum = calculateChecksum(digits);
  const groups = splitIntoGroups(digits);
  return (
    <Card
      size="sm"
      className={`gap-4 bg-input/30 py-4 print:break-inside-avoid print:last:break-before-page ${className}`}
    >
      <CardHeader className="px-4">
        <CardTitle className="text-sm">{title}</CardTitle>
        <CardAction className="row-span-1 -my-1.5 -mr-2 text-muted-foreground">
          <CopyButton value={groups.join(' ')} label={title.toLowerCase()} disabled={outdated} />
        </CardAction>
      </CardHeader>
      <CardContent
        className={`${heightClass} -mb-4 min-h-12 overflow-y-auto px-0 font-mono text-base leading-7 [word-spacing:calc(1rem-1ch)] md:text-sm md:leading-6 print:h-auto print:max-h-none`}
      >
        <div className="row-stripes px-4">{groups.join(' ')}</div>
      </CardContent>
      <CardFooter className="justify-between border-t px-4 [.border-t]:pt-4">
        <p className="leading-5 font-medium text-muted-foreground">
          Checksum <span className="font-mono text-base/5 font-normal text-foreground md:text-sm/5">{checksum}</span>
        </p>
        <div className="-my-1.5 -mr-2 flex text-muted-foreground">
          <CopyButton value={checksum} label={`${title.toLowerCase()} checksum`} disabled={outdated} />
        </div>
      </CardFooter>
    </Card>
  );
}

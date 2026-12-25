import { Table, TableBody, TableCell, TableHead, TableRow } from '@/components/ui/table';

export function ExampleTable({ rows }: { rows: [string, string[]][] }) {
  return (
    <Table className="font-mono tabular-nums">
      <TableBody>
        {rows.map(([label, values]) => (
          <TableRow key={label}>
            {label ? (
              <TableHead scope="row" className="h-auto px-0 font-sans text-muted-foreground">
                {label}
              </TableHead>
            ) : (
              <TableCell />
            )}
            {values.map((value, index) => (
              <TableCell key={index} className="px-1 py-2 text-right">
                {value}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"

const names: Record<number, string> = { 9: "tab", 10: "enter", 32: "space" }
const codes = [9, 10, ...Array.from({ length: 95 }, (_, index) => index + 32)]
const columnCount = 6
const rowCount = Math.ceil(codes.length / columnCount)
const columns = Array.from({ length: columnCount }, (_, index) =>
  codes.slice(index * rowCount, (index + 1) * rowCount),
)

export function AsciiTable() {
  return (
    <div className="grid grid-cols-3 content-start items-start gap-x-2 gap-y-4 min-[640px]:grid-cols-6 print:grid-cols-6">
      {columns.map((column) => (
        <Table key={column[0]} className="font-mono text-xs tabular-nums">
          <TableBody>
            {column.map((code) => (
              <TableRow key={code}>
                <TableCell className="w-px px-0 py-0.5 text-muted-foreground">
                  {String(code).padStart(3, "0")}
                </TableCell>
                <TableCell className="px-1 py-0.5">
                  {names[code] ?? String.fromCharCode(code)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ))}
    </div>
  )
}

import type { ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type Props = { title: string; description: string; steps: string[]; children: ReactNode };

export function GuideColumn({ title, description, steps, children }: Props) {
  return (
    <Card
      size="sm"
      className="min-[860px]:row-span-3 min-[860px]:grid min-[860px]:grid-rows-subgrid print:row-span-3 print:grid print:break-inside-avoid print:grid-rows-subgrid"
    >
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ol className="grid list-decimal gap-2 pl-5">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </CardContent>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

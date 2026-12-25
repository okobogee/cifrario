import type { ReactNode } from 'react';

export function HandSection({ steps, children }: { steps: string[]; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col gap-6">
      <ol className="grid flex-1 list-decimal content-start gap-2 pl-5">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      {children}
    </div>
  );
}

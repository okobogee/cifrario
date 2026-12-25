import type { ReactNode } from 'react';

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="-mb-1 flex h-6 items-center gap-1">
      <h2 className="text-sm font-medium">{title}</h2>
      {children}
    </div>
  );
}

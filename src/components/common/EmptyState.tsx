import type { ReactNode } from 'react';
import { PackageOpen } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'border-border bg-surface flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-14 text-center',
        className,
      )}
    >
      <div className="bg-surface-muted text-text-muted mb-4 flex h-14 w-14 items-center justify-center rounded-full">
        {icon ?? <PackageOpen className="h-7 w-7" aria-hidden="true" />}
      </div>
      <h2 className="text-text-primary text-lg font-semibold">{title}</h2>
      {description && <p className="text-text-secondary mt-1.5 max-w-sm text-sm">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

import { cn } from '@/utils/cn';

export interface ProductSkeletonProps {
  count?: number;
  className?: string;
}

export function ProductSkeleton({ count = 8, className }: ProductSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading products"
      className={cn(
        'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
        className,
      )}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="border-border bg-surface flex flex-col overflow-hidden rounded-xl border"
          aria-hidden="true"
        >
          <div className="bg-surface-muted aspect-square w-full animate-pulse" />
          <div className="flex flex-1 flex-col gap-3 p-4">
            <div className="bg-surface-muted h-3 w-20 animate-pulse rounded" />
            <div className="space-y-2">
              <div className="bg-surface-muted h-4 w-full animate-pulse rounded" />
              <div className="bg-surface-muted h-4 w-3/4 animate-pulse rounded" />
            </div>
            <div className="bg-surface-muted h-3 w-16 animate-pulse rounded" />
            <div className="border-border mt-auto flex items-center justify-between border-t pt-4">
              <div className="bg-surface-muted h-6 w-20 animate-pulse rounded" />
              <div className="bg-surface-muted h-8 w-16 animate-pulse rounded-md" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

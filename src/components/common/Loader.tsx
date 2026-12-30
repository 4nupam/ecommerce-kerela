import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export type LoaderSize = 'sm' | 'md' | 'lg';

export interface LoaderProps {
  size?: LoaderSize;
  label?: string;
  fullScreen?: boolean;
  className?: string;
}

const sizeMap: Record<LoaderSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-7 w-7',
  lg: 'h-10 w-10',
};

export function Loader({
  size = 'md',
  label = 'Loading...',
  fullScreen = false,
  className,
}: LoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'text-text-secondary flex flex-col items-center justify-center gap-3',
        fullScreen ? 'bg-background/80 fixed inset-0 z-50 backdrop-blur-xs' : 'py-10',
        className,
      )}
    >
      <Loader2 className={cn('text-primary animate-spin', sizeMap[size])} aria-hidden="true" />
      <span className={cn(label ? 'text-sm font-medium' : 'sr-only')}>{label || 'Loading'}</span>
    </div>
  );
}

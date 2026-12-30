import { AlertCircle, RefreshCw } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from './Button';

export interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  compact?: boolean;
  className?: string;
}

export function ErrorMessage({
  title = 'Something went wrong',
  message,
  onRetry,
  retryLabel = 'Try again',
  compact = false,
  className,
}: ErrorMessageProps) {
  if (compact) {
    return (
      <div
        role="alert"
        className={cn(
          'border-error/25 bg-error-bg text-error flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm',
          className,
        )}
      >
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="flex-1">{message}</span>
        {onRetry && (
          <Button variant="ghost" size="sm" onClick={onRetry} className="text-error">
            {retryLabel}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div
      role="alert"
      className={cn(
        'border-error/20 bg-surface flex flex-col items-center justify-center rounded-xl border px-6 py-10 text-center shadow-xs',
        className,
      )}
    >
      <div className="bg-error-bg text-error mb-4 flex h-12 w-12 items-center justify-center rounded-full">
        <AlertCircle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="text-text-primary text-lg font-semibold">{title}</h2>
      <p className="text-text-secondary mt-1.5 max-w-md text-sm">{message}</p>
      {onRetry && (
        <Button
          variant="outline"
          size="md"
          onClick={onRetry}
          leftIcon={<RefreshCw className="h-4 w-4" aria-hidden="true" />}
          className="mt-5"
        >
          {retryLabel}
        </Button>
      )}
    </div>
  );
}

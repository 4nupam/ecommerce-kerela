import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftElement?: ReactNode;
  rightElement?: ReactNode;
  containerClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Input({
  label,
  helperText,
  error,
  leftElement,
  rightElement,
  id,
  className,
  containerClassName,
  required,
  ref,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const describedBy = [error ? errorId : undefined, helperText ? helperId : undefined]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-text-primary text-sm font-medium">
          {label}
          {required && (
            <span className="text-error ml-0.5" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className="relative flex items-center">
        {leftElement && (
          <span className="text-text-muted pointer-events-none absolute left-3 inline-flex items-center">
            {leftElement}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={cn(
            'bg-surface text-text-primary placeholder:text-text-muted h-10 w-full rounded-lg border px-3 text-sm transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60',
            error
              ? 'border-error focus-visible:outline-error'
              : 'border-border-strong focus-visible:border-primary',
            Boolean(leftElement) && 'pl-10',
            Boolean(rightElement) && 'pr-10',
            className,
          )}
          {...props}
        />
        {rightElement && (
          <span className="text-text-muted absolute right-3 inline-flex items-center">
            {rightElement}
          </span>
        )}
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-error text-xs font-medium">
          {error}
        </p>
      )}
      {!error && helperText && (
        <p id={helperId} className="text-text-secondary text-xs">
          {helperText}
        </p>
      )}
    </div>
  );
}

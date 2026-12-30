import { Search, X } from 'lucide-react';
import { Input } from '@/components/common';

export interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function ProductSearch({
  value,
  onChange,
  placeholder = 'Search products by name or description...',
  className,
}: ProductSearchProps) {
  return (
    <Input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      aria-label="Search products"
      containerClassName={className}
      leftElement={<Search className="h-4 w-4" aria-hidden="true" />}
      rightElement={
        value ? (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="text-text-muted hover:text-text-primary inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : undefined
      }
    />
  );
}

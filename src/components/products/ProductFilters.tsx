import { useId } from 'react';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/common';
import type { ProductCategory, SortOption } from '@/types';
import { cn } from '@/utils/cn';
import { SORT_OPTIONS } from '@/utils/constants';
import { formatCategoryLabel } from '@/utils/formatCurrency';

export interface ProductFiltersProps {
  categories: readonly ProductCategory[];
  selectedCategory: string;
  sortBy: SortOption;
  onCategoryChange: (category: string) => void;
  onSortChange: (sortBy: SortOption) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  isLoadingCategories?: boolean;
  layout?: 'horizontal' | 'vertical';
}

export function ProductFilters({
  categories,
  selectedCategory,
  sortBy,
  onCategoryChange,
  onSortChange,
  onReset,
  hasActiveFilters,
  isLoadingCategories = false,
  layout = 'horizontal',
}: ProductFiltersProps) {
  const sortId = useId();
  const allCategories = ['all', ...categories];

  return (
    <div
      className={cn(
        'flex gap-4',
        layout === 'horizontal'
          ? 'flex-col lg:flex-row lg:items-center lg:justify-between'
          : 'flex-col',
      )}
    >
      <div className="space-y-2">
        {layout === 'vertical' && (
          <h2 className="text-text-primary text-sm font-semibold">Category</h2>
        )}
        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap items-center gap-2"
        >
          {isLoadingCategories && categories.length === 0
            ? Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-surface-muted h-8 w-24 animate-pulse rounded-full"
                  aria-hidden="true"
                />
              ))
            : allCategories.map((category) => {
                const isSelected = selectedCategory === category;
                const label = category === 'all' ? 'All Categories' : formatCategoryLabel(category);

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onCategoryChange(category)}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-sm',
                      isSelected
                        ? 'border-primary bg-primary text-white shadow-xs'
                        : 'border-border-strong bg-surface text-text-secondary hover:bg-surface-muted hover:text-text-primary',
                    )}
                  >
                    {label}
                  </button>
                );
              })}
        </div>
      </div>

      <div
        className={cn(
          'flex items-center gap-3',
          layout === 'vertical' ? 'flex-col items-stretch' : 'flex-wrap sm:flex-nowrap',
        )}
      >
        <div
          className={cn(
            'flex items-center gap-2',
            layout === 'vertical' && 'flex-col items-stretch',
          )}
        >
          <label
            htmlFor={sortId}
            className="text-text-secondary text-sm font-medium whitespace-nowrap"
          >
            Sort by
          </label>
          <select
            id={sortId}
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value as SortOption)}
            className="border-border-strong bg-surface text-text-primary focus-visible:border-primary h-10 w-full rounded-lg border px-3 text-sm transition-colors sm:w-auto sm:min-w-[180px]"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}

import type { Product } from '@/types';
import { cn } from '@/utils/cn';
import { ProductCard } from './ProductCard';

export interface ProductGridProps {
  products: readonly Product[];
  prioritizeFirst?: number;
  className?: string;
}

export function ProductGrid({ products, prioritizeFirst = 0, className }: ProductGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
        className,
      )}
    >
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < prioritizeFirst} />
      ))}
    </div>
  );
}

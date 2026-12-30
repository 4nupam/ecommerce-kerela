import { beforeEach, describe, expect, it, vi } from 'vitest';
import { apiClient, categoryService, productService } from '@/services';
import { mockCategories, mockProducts } from '@/test/fixtures';

describe('productService & categoryService', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches all products', async () => {
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValueOnce(mockProducts);

    const result = await productService.getAll();

    expect(getSpy).toHaveBeenCalledWith('/products', { signal: undefined });
    expect(result).toEqual(mockProducts);
  });

  it('fetches a single product by id with AbortSignal', async () => {
    const product = mockProducts[0]!;
    const controller = new AbortController();
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValueOnce(product);

    const result = await productService.getById(product.id, { signal: controller.signal });

    expect(getSpy).toHaveBeenCalledWith('/products/1', { signal: controller.signal });
    expect(result).toEqual(product);
  });

  it('encodes category name when fetching products by category', async () => {
    const filtered = [mockProducts[0]!];
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValueOnce(filtered);

    const result = await productService.getByCategory("men's clothing");

    expect(getSpy).toHaveBeenCalledWith("/products/category/men's%20clothing", {
      signal: undefined,
    });
    expect(result).toEqual(filtered);
  });

  it('fetches all categories', async () => {
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValueOnce(mockCategories);

    const result = await categoryService.getAll();

    expect(getSpy).toHaveBeenCalledWith('/products/categories', { signal: undefined });
    expect(result).toEqual(mockCategories);
  });

  it('delegates getProductsByCategory to productService', async () => {
    const spy = vi.spyOn(productService, 'getByCategory').mockResolvedValueOnce([mockProducts[2]!]);

    const result = await categoryService.getProductsByCategory('electronics');

    expect(spy).toHaveBeenCalledWith('electronics', undefined);
    expect(result).toHaveLength(1);
  });
});

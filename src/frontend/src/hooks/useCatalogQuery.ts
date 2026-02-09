import { useState, useEffect, useMemo } from 'react';
import { useSearchProducts, useProducts } from './useQueries';
import { useDebounce } from 'react-use';
import type { ProductWithCategoryName } from '../backend';

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'name-asc';

export function useCatalogQuery(
  searchQuery: string,
  categoryId: bigint | null,
  selectedTags: string[],
  priceMin: number | null,
  priceMax: number | null,
  sortBy: SortOption,
  page: number
) {
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);

  useDebounce(
    () => {
      setDebouncedQuery(searchQuery);
    },
    300,
    [searchQuery]
  );

  const hasFilters = debouncedQuery || categoryId !== null || selectedTags.length > 0 || priceMin !== null || priceMax !== null;

  const searchResult = useSearchProducts(
    debouncedQuery,
    categoryId,
    selectedTags,
    priceMin,
    priceMax
  );

  const productsResult = useProducts(page);

  const activeResult = hasFilters ? searchResult : productsResult;

  const sortedProducts = useMemo(() => {
    if (!activeResult.data) return [];
    
    const products = [...activeResult.data];
    
    switch (sortBy) {
      case 'newest':
        return products.sort((a, b) => Number(b.createdAt - a.createdAt));
      case 'price-asc':
        return products.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return products.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return products.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return products;
    }
  }, [activeResult.data, sortBy]);

  return {
    products: sortedProducts,
    isLoading: activeResult.isLoading,
    isError: activeResult.isError,
    error: activeResult.error,
  };
}

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ProductWithCategoryName, Category, Product } from '../backend';

export function useCategories() {
  const { actor, isFetching } = useActor();

  return useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProducts(page: number) {
  const { actor, isFetching } = useActor();

  return useQuery<ProductWithCategoryName[]>({
    queryKey: ['products', page],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProducts(BigInt(page));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSearchProducts(
  queryText: string,
  categoryId: bigint | null,
  tags: string[],
  priceMin: number | null,
  priceMax: number | null
) {
  const { actor, isFetching } = useActor();

  return useQuery<ProductWithCategoryName[]>({
    queryKey: ['searchProducts', queryText, categoryId?.toString(), tags, priceMin, priceMax],
    queryFn: async () => {
      if (!actor) return [];
      const priceRange = priceMin !== null && priceMax !== null ? { min: priceMin, max: priceMax } : null;
      return actor.searchProducts(queryText, categoryId, tags, priceRange);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProductDetail(productId: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<ProductWithCategoryName>({
    queryKey: ['product', productId.toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getProductWithCategory(productId);
    },
    enabled: !!actor && !isFetching,
    retry: false,
  });
}

export function useRelatedProducts(categoryName: string, excludeProductId: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<ProductWithCategoryName[]>({
    queryKey: ['relatedProducts', categoryName, excludeProductId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      const allProducts = await actor.searchProducts('', null, [], null);
      return allProducts
        .filter(p => p.category === categoryName && p.id !== excludeProductId)
        .slice(0, 4);
    },
    enabled: !!actor && !isFetching && !!categoryName,
  });
}

export function useAddProductMutation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (product: Product) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addProduct(product);
    },
    onSuccess: () => {
      // Invalidate all product-related queries to refetch data
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['searchProducts'] });
      queryClient.invalidateQueries({ queryKey: ['product'] });
      queryClient.invalidateQueries({ queryKey: ['relatedProducts'] });
    },
  });
}

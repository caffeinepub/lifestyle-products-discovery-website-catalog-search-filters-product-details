export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'name-asc';

export const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

export function getSortLabel(value: SortOption): string {
  return sortOptions.find(opt => opt.value === value)?.label || 'Newest';
}

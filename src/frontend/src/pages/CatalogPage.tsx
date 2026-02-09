import { useState } from 'react';
import { useCatalogQuery } from '../hooks/useCatalogQuery';
import { useCategories } from '../hooks/useQueries';
import { CatalogFilters } from '../components/catalog/CatalogFilters';
import { ProductGrid } from '../components/catalog/ProductGrid';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { sortOptions, type SortOption } from '../lib/catalogSort';

export function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryId, setCategoryId] = useState<bigint | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState<number | null>(null);
  const [priceMax, setPriceMax] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [page] = useState(0);

  const { data: categories } = useCategories();
  const { products, isLoading, isError } = useCatalogQuery(
    searchQuery,
    categoryId,
    selectedTags,
    priceMin,
    priceMax,
    sortBy,
    page
  );

  const handleClearFilters = () => {
    setSearchQuery('');
    setCategoryId(null);
    setSelectedTags([]);
    setPriceMin(null);
    setPriceMax(null);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-accent/30 to-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative py-12 md:py-16">
            <img
              src="/assets/generated/lifestylia-hero.dim_1600x600.png"
              alt="Discover lifestyle products"
              className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-multiply"
            />
            <div className="relative z-10 max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-4">
                Discover Your Style
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                Curated lifestyle products for the modern home, wellness, beauty, and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Filters and Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <CatalogFilters
              categories={categories || []}
              selectedCategoryId={categoryId}
              onCategoryChange={setCategoryId}
              selectedTags={selectedTags}
              onTagsChange={setSelectedTags}
              priceMin={priceMin}
              priceMax={priceMax}
              onPriceMinChange={setPriceMin}
              onPriceMaxChange={setPriceMax}
              onClearFilters={handleClearFilters}
            />
          </aside>
          <div className="lg:col-span-3">
            <ProductGrid products={products} isLoading={isLoading} isError={isError} />
          </div>
        </div>
      </div>
    </div>
  );
}

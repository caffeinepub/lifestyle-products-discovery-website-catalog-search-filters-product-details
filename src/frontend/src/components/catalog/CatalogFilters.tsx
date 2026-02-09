import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import type { Category } from '../../backend';

interface CatalogFiltersProps {
  categories: Category[];
  selectedCategoryId: bigint | null;
  onCategoryChange: (categoryId: bigint | null) => void;
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  priceMin: number | null;
  priceMax: number | null;
  onPriceMinChange: (value: number | null) => void;
  onPriceMaxChange: (value: number | null) => void;
  onClearFilters: () => void;
}

const commonTags = ['Organic', 'Sustainable', 'Premium', 'Handmade', 'Eco-friendly', 'Luxury'];

export function CatalogFilters({
  categories,
  selectedCategoryId,
  onCategoryChange,
  selectedTags,
  onTagsChange,
  priceMin,
  priceMax,
  onPriceMinChange,
  onPriceMaxChange,
  onClearFilters,
}: CatalogFiltersProps) {
  const hasActiveFilters =
    selectedCategoryId !== null ||
    selectedTags.length > 0 ||
    priceMin !== null ||
    priceMax !== null;

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      onTagsChange(selectedTags.filter((t) => t !== tag));
    } else {
      onTagsChange([...selectedTags, tag]);
    }
  };

  return (
    <div className="space-y-6 sticky top-20">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            Clear all
          </Button>
        )}
      </div>

      <Separator />

      {/* Category Filter */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Category</Label>
        <Select
          value={selectedCategoryId?.toString() || 'all'}
          onValueChange={(value) => onCategoryChange(value === 'all' ? null : BigInt(value))}
        >
          <SelectTrigger>
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id.toString()} value={category.id.toString()}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Tags Filter */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Tags</Label>
        <div className="flex flex-wrap gap-2">
          {commonTags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTags.includes(tag) ? 'default' : 'outline'}
              className="cursor-pointer hover:bg-accent transition-colors"
              onClick={() => toggleTag(tag)}
            >
              {tag}
              {selectedTags.includes(tag) && <X className="ml-1 h-3 w-3" />}
            </Badge>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range Filter */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Price Range</Label>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="price-min" className="text-xs text-muted-foreground">
              Min
            </Label>
            <Input
              id="price-min"
              type="number"
              placeholder="0"
              value={priceMin ?? ''}
              onChange={(e) =>
                onPriceMinChange(e.target.value ? parseFloat(e.target.value) : null)
              }
              min="0"
              step="0.01"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="price-max" className="text-xs text-muted-foreground">
              Max
            </Label>
            <Input
              id="price-max"
              type="number"
              placeholder="1000"
              value={priceMax ?? ''}
              onChange={(e) =>
                onPriceMaxChange(e.target.value ? parseFloat(e.target.value) : null)
              }
              min="0"
              step="0.01"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

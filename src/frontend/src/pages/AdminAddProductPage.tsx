import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCategories, useAddProductMutation } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';
import type { Product } from '../backend';

export function AdminAddProductPage() {
  const navigate = useNavigate();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const addProductMutation = useAddProductMutation();

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    brand: '',
    price: '',
    currency: 'USD',
    categoryId: '',
    tags: '',
    description: '',
    imageUrl: '',
    rating: '',
  });

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validate required fields
    if (!formData.id || !formData.name || !formData.brand || !formData.price || !formData.categoryId) {
      setError('Please fill in all required fields (ID, Name, Brand, Price, and Category).');
      return;
    }

    // Parse and validate numeric fields
    const productId = parseInt(formData.id);
    if (isNaN(productId) || productId < 0) {
      setError('Product ID must be a valid positive number.');
      return;
    }

    const price = parseFloat(formData.price);
    if (isNaN(price) || price < 0) {
      setError('Price must be a valid positive number.');
      return;
    }

    const categoryId = parseInt(formData.categoryId);
    if (isNaN(categoryId)) {
      setError('Please select a valid category.');
      return;
    }

    let rating: number | undefined = undefined;
    if (formData.rating) {
      const ratingValue = parseFloat(formData.rating);
      if (isNaN(ratingValue) || ratingValue < 0 || ratingValue > 5) {
        setError('Rating must be a number between 0 and 5.');
        return;
      }
      rating = ratingValue;
    }

    // Parse tags (comma-separated)
    const tags = formData.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    // Create product object
    const product: Product = {
      id: BigInt(productId),
      name: formData.name,
      brand: formData.brand,
      price,
      currency: formData.currency,
      categoryId: BigInt(categoryId),
      tags,
      description: formData.description,
      imageUrl: formData.imageUrl,
      rating,
      createdAt: BigInt(Date.now() * 1000000), // Convert to nanoseconds
    };

    try {
      await addProductMutation.mutateAsync(product);
      setSuccess(true);
      // Reset form
      setFormData({
        id: '',
        name: '',
        brand: '',
        price: '',
        currency: 'USD',
        categoryId: '',
        tags: '',
        description: '',
        imageUrl: '',
        rating: '',
      });
    } catch (err: any) {
      // Extract error message from backend trap
      const errorMessage = err?.message || 'Failed to add product. Please try again.';
      if (errorMessage.includes('Product ID is already used')) {
        setError('This Product ID is already in use. Please choose a different ID.');
      } else {
        setError(errorMessage);
      }
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(null);
    setSuccess(false);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate({ to: '/' })}
        className="mb-6 gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Catalog
      </Button>

      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-serif">Add New Product</CardTitle>
          <CardDescription>
            Fill in the details below to add a new product to the catalog.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="mb-6 border-success bg-success/10">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <AlertTitle className="text-success">Success!</AlertTitle>
              <AlertDescription>
                Product added successfully. You can now{' '}
                <button
                  onClick={() => navigate({ to: '/' })}
                  className="underline font-medium hover:no-underline"
                >
                  view it in the catalog
                </button>
                {' '}or add another product below.
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="id">
                  Product ID <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="id"
                  type="number"
                  min="0"
                  value={formData.id}
                  onChange={(e) => handleInputChange('id', e.target.value)}
                  placeholder="e.g., 1001"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">
                  Product Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Organic Cotton T-Shirt"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="brand">
                  Brand <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="brand"
                  value={formData.brand}
                  onChange={(e) => handleInputChange('brand', e.target.value)}
                  placeholder="e.g., EcoWear"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">
                  Price <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                  placeholder="e.g., 29.99"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Input
                  id="currency"
                  value={formData.currency}
                  onChange={(e) => handleInputChange('currency', e.target.value)}
                  placeholder="e.g., USD"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">
                  Category <span className="text-destructive">*</span>
                </Label>
                {categoriesLoading ? (
                  <div className="flex items-center gap-2 h-10 px-3 border rounded-md">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm text-muted-foreground">Loading categories...</span>
                  </div>
                ) : (
                  <Select
                    value={formData.categoryId}
                    onValueChange={(value) => handleInputChange('categoryId', value)}
                    required
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories?.map((category) => (
                        <SelectItem key={category.id.toString()} value={category.id.toString()}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">
                Tags <span className="text-muted-foreground text-sm">(comma-separated)</span>
              </Label>
              <Input
                id="tags"
                value={formData.tags}
                onChange={(e) => handleInputChange('tags', e.target.value)}
                placeholder="e.g., organic, sustainable, cotton"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input
                id="imageUrl"
                type="url"
                value={formData.imageUrl}
                onChange={(e) => handleInputChange('imageUrl', e.target.value)}
                placeholder="e.g., https://example.com/image.jpg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rating">
                Rating <span className="text-muted-foreground text-sm">(optional, 0-5)</span>
              </Label>
              <Input
                id="rating"
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={formData.rating}
                onChange={(e) => handleInputChange('rating', e.target.value)}
                placeholder="e.g., 4.5"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Enter a detailed product description..."
                rows={5}
              />
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                disabled={addProductMutation.isPending}
                className="flex-1"
              >
                {addProductMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Adding Product...
                  </>
                ) : (
                  'Add Product'
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate({ to: '/' })}
                disabled={addProductMutation.isPending}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

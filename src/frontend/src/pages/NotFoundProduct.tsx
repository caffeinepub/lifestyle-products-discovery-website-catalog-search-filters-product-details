import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { PackageX } from 'lucide-react';

export function NotFoundProduct() {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-md mx-auto text-center">
        <PackageX className="h-24 w-24 mx-auto mb-6 text-muted-foreground" />
        <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
        <p className="text-muted-foreground mb-8">
          Sorry, we couldn't find the product you're looking for. It may have been removed or the link might be incorrect.
        </p>
        <Button onClick={() => navigate({ to: '/' })} size="lg">
          Back to Catalog
        </Button>
      </div>
    </div>
  );
}

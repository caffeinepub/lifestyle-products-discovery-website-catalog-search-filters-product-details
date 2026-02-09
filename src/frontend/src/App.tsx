import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { AppLayout } from './components/layout/AppLayout';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { NotFoundProduct } from './pages/NotFoundProduct';
import { AdminAddProductPage } from './pages/AdminAddProductPage';

const rootRoute = createRootRoute({
  component: AppLayout,
});

const catalogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: CatalogPage,
});

const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/product/$productId',
  component: ProductDetailPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminAddProductPage,
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/product-not-found',
  component: NotFoundProduct,
});

const routeTree = rootRoute.addChildren([catalogRoute, productRoute, adminRoute, notFoundRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}

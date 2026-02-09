# Specification

## Summary
**Goal:** Add an Admin Add Product page so a user can create new catalog products via a form and submit them using the existing backend `addProduct` method.

**Planned changes:**
- Add a new route (e.g., `/admin`) that renders an Admin Add Product page.
- Build a product creation form with fields: id (Nat), name, brand, price (number), currency, category (select from existing categories), tags (multi-value), description, imageUrl, and optional rating.
- On submit, call backend `addProduct` with a complete Product payload including `createdAt`, and show clear English success/error messages without navigating away on error.
- Add a React Query mutation hook for creating products and invalidate/refetch relevant catalog/search/product-detail queries after success.
- Add an "Admin" link/button in the header navigation to access the admin page (English text, consistent styling), without editing immutable UI paths.

**User-visible outcome:** Users can navigate to an Admin page, fill out a form to add a new product, see success or error feedback, and return to the catalog (and/or view the created product) with the new item appearing without a hard reload.

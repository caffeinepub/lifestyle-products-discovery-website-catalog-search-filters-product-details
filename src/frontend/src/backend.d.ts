import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ProductWithCategoryName {
    id: bigint;
    name: string;
    createdAt: bigint;
    tags: Array<string>;
    description: string;
    imageUrl: string;
    currency: string;
    category: string;
    brand: string;
    rating?: number;
    price: number;
}
export interface PriceRange {
    max: number;
    min: number;
}
export interface Product {
    id: bigint;
    categoryId: bigint;
    name: string;
    createdAt: bigint;
    tags: Array<string>;
    description: string;
    imageUrl: string;
    currency: string;
    brand: string;
    rating?: number;
    price: number;
}
export interface Category {
    id: bigint;
    name: string;
}
export interface backendInterface {
    addCategory(category: Category): Promise<void>;
    addProduct(product: Product): Promise<void>;
    getCategories(): Promise<Array<Category>>;
    getProductWithCategory(productId: bigint): Promise<ProductWithCategoryName>;
    getProducts(pageNumber: bigint): Promise<Array<ProductWithCategoryName>>;
    searchProducts(queryText: string, categoryId: bigint | null, tags: Array<string>, priceRange: PriceRange | null): Promise<Array<ProductWithCategoryName>>;
}

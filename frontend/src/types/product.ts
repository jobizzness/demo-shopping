/**
 * Product-related TypeScript type definitions
 */

/**
 * Product category enum
 */
export type ProductCategory = 'fitness' | 'nutrition' | 'equipment' | 'apparel' | 'other';

/**
 * Product interface matching backend schema
 */
export interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    category: ProductCategory;
    imageUrl: string;
    stock: number;
    featured: boolean;
    createdAt?: string;
    updatedAt?: string;
}

/**
 * Cart-related TypeScript type definitions
 * Ensures type safety across the shopping cart feature
 */

import { Product } from './product';

/**
 * Represents a single item in the shopping cart
 * Extends product information with quantity
 */
export interface CartItem {
    product: Product;
    quantity: number;
}

/**
 * Cart context value interface
 * Defines all cart operations and state
 */
export interface CartContextType {
    /** Array of items currently in the cart */
    items: CartItem[];

    /** Total number of items (sum of all quantities) */
    itemCount: number;

    /** Total price of all items in cart */
    total: number;

    /** Add a product to cart or increment quantity if already exists */
    addItem: (product: Product, quantity?: number) => void;

    /** Remove a product from cart completely */
    removeItem: (productId: string) => void;

    /** Update quantity of a specific product */
    updateQuantity: (productId: string, quantity: number) => void;

    /** Clear all items from cart */
    clearCart: () => void;
}

/**
 * Shopping Cart Context Provider
 * 
 * Manages global cart state with localStorage persistence.
 * Provides cart operations to all child components.
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CartItem, CartContextType } from '../types/cart';
import { Product } from '../types/product';

// Local storage key for cart persistence
const CART_STORAGE_KEY = 'eric-tech-cart';

/**
 * Cart context - provides cart state and operations
 */
const CartContext = createContext<CartContextType | undefined>(undefined);

/**
 * Custom hook to access cart context
 * @throws Error if used outside CartProvider
 */
export const useCart = (): CartContextType => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

/**
 * Cart Provider Props
 */
interface CartProviderProps {
    children: React.ReactNode;
}

/**
 * CartProvider Component
 * Wraps the app to provide cart functionality
 */
export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    /**
     * Load cart from localStorage on mount
     */
    useEffect(() => {
        try {
            const savedCart = localStorage.getItem(CART_STORAGE_KEY);
            console.log('📦 Loading cart from localStorage:', savedCart);

            if (savedCart) {
                const parsedCart = JSON.parse(savedCart);
                console.log('✅ Cart loaded successfully:', parsedCart);
                setItems(parsedCart);
            } else {
                console.log('ℹ️ No saved cart found');
            }
        } catch (error) {
            console.error('❌ Failed to load cart from localStorage:', error);
        } finally {
            setIsLoaded(true);
        }
    }, []);

    /**
     * Save cart to localStorage whenever it changes
     * Only save after initial load to avoid overwriting with empty array
     */
    useEffect(() => {
        if (!isLoaded) return;

        try {
            console.log('💾 Saving cart to localStorage:', items);
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
            console.log('✅ Cart saved successfully');
        } catch (error) {
            console.error('❌ Failed to save cart to localStorage:', error);
        }
    }, [items, isLoaded]);

    /**
     * Calculate total number of items in cart
     */
    const itemCount = items.reduce((total, item) => total + item.quantity, 0);

    /**
     * Calculate total price of all items
     */
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    /**
     * Add item to cart or increment quantity if already exists
     */
    const addItem = useCallback((product: Product, quantity: number = 1) => {
        setItems((currentItems) => {
            const existingItemIndex = currentItems.findIndex(
                (item) => item.product._id === product._id
            );

            if (existingItemIndex > -1) {
                // Item exists, increment quantity
                const updatedItems = [...currentItems];
                updatedItems[existingItemIndex] = {
                    ...updatedItems[existingItemIndex],
                    quantity: updatedItems[existingItemIndex].quantity + quantity,
                };
                return updatedItems;
            } else {
                // New item, add to cart
                return [...currentItems, { product, quantity }];
            }
        });
    }, []);

    /**
     * Remove item from cart completely
     */
    const removeItem = useCallback((productId: string) => {
        setItems((currentItems) =>
            currentItems.filter((item) => item.product._id !== productId)
        );
    }, []);

    /**
     * Update quantity of a specific item
     * Removes item if quantity is 0 or less
     */
    const updateQuantity = useCallback((productId: string, quantity: number) => {
        if (quantity <= 0) {
            removeItem(productId);
            return;
        }

        setItems((currentItems) =>
            currentItems.map((item) =>
                item.product._id === productId ? { ...item, quantity } : item
            )
        );
    }, [removeItem]);

    /**
     * Clear all items from cart
     */
    const clearCart = useCallback(() => {
        setItems([]);
    }, []);

    const value: CartContextType = {
        items,
        itemCount,
        total,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

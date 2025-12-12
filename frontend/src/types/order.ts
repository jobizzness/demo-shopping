/**
 * Order-related TypeScript type definitions
 */

/**
 * Shipping address interface
 */
export interface ShippingAddress {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}

/**
 * Order item interface
 */
export interface OrderItem {
    productId: string;
    quantity: number;
}

/**
 * Order creation payload
 */
export interface CreateOrderPayload {
    userId: string;
    items: OrderItem[];
    shippingAddress: ShippingAddress;
}

/**
 * Order interface (response from API)
 */
export interface Order {
    _id: string;
    userId: string;
    items: OrderItem[];
    shippingAddress: ShippingAddress;
    total: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    createdAt: string;
    updatedAt: string;
}

/**
 * Cart Page Component
 * 
 * Displays all items in the shopping cart with:
 * - Product details and images
 * - Quantity controls
 * - Individual and total pricing
 * - Remove item functionality
 * - Checkout navigation
 */

import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/card';

export default function CartPage() {
    const { items, total, updateQuantity, removeItem } = useCart();

    /**
     * Handle quantity increment
     */
    const handleIncrement = (productId: string, currentQuantity: number) => {
        updateQuantity(productId, currentQuantity + 1);
    };

    /**
     * Handle quantity decrement
     */
    const handleDecrement = (productId: string, currentQuantity: number) => {
        if (currentQuantity > 1) {
            updateQuantity(productId, currentQuantity - 1);
        }
    };

    /**
     * Render empty cart state
     */
    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
                <ShoppingCart className="h-24 w-24 text-muted-foreground" />
                <h2 className="text-2xl font-bold">Your cart is empty</h2>
                <p className="text-muted-foreground">Add some products to get started!</p>
                <Link to="/products">
                    <Button>Browse Products</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="space-y-4 mb-8">
                {items.map(({ product, quantity }) => (
                    <Card key={product._id}>
                        <CardContent className="p-6">
                            <div className="flex gap-6">
                                {/* Product Image */}
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="w-24 h-24 object-cover rounded-md"
                                />

                                {/* Product Details */}
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg">{product.name}</h3>
                                    <p className="text-sm text-muted-foreground line-clamp-2">
                                        {product.description}
                                    </p>
                                    <p className="text-lg font-bold mt-2">
                                        ${product.price.toFixed(2)}
                                    </p>
                                </div>

                                {/* Quantity Controls */}
                                <div className="flex flex-col items-end justify-between">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => removeItem(product._id)}
                                        className="text-destructive hover:text-destructive"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>

                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDecrement(product._id, quantity)}
                                            disabled={quantity <= 1}
                                        >
                                            <Minus className="h-4 w-4" />
                                        </Button>
                                        <span className="w-12 text-center font-medium">{quantity}</span>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleIncrement(product._id, quantity)}
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                    </div>

                                    <p className="font-bold text-lg">
                                        ${(product.price * quantity).toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Cart Summary */}
            <Card>
                <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <div className="flex justify-between text-lg">
                        <span>Subtotal ({items.length} {items.length === 1 ? 'item' : 'items'})</span>
                        <span className="font-bold">${total.toFixed(2)}</span>
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                    <Link to="/checkout" className="w-full">
                        <Button className="w-full" size="lg">
                            Proceed to Checkout
                        </Button>
                    </Link>
                    <Link to="/products" className="w-full">
                        <Button variant="outline" className="w-full">
                            Continue Shopping
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
        </div>
    );
}

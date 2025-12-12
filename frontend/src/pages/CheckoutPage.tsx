/**
 * Checkout Page Component
 * 
 * Handles the checkout process:
 * - Displays order summary
 * - Collects shipping address
 * - Validates form inputs
 * - Creates order via API
 * - Redirects to confirmation page
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/card';
import { ShoppingCart, AlertCircle, Loader2 } from 'lucide-react';

/**
 * Form data interface
 */
interface FormData {
    email: string;
    name: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}

/**
 * Form errors interface
 */
interface FormErrors {
    [key: string]: string;
}

export default function CheckoutPage() {
    const navigate = useNavigate();
    const { items, total, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form state
    const [formData, setFormData] = useState<FormData>({
        email: '',
        name: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
    });

    // Form validation errors
    const [formErrors, setFormErrors] = useState<FormErrors>({});

    /**
     * Handle input change
     */
    const handleInputChange = (field: keyof FormData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        // Clear error for this field when user starts typing
        if (formErrors[field]) {
            setFormErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    /**
     * Validate form data
     */
    const validateForm = (): boolean => {
        const errors: FormErrors = {};

        if (!formData.email.trim()) {
            errors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = 'Invalid email format';
        }
        if (!formData.name.trim()) {
            errors.name = 'Name is required';
        }
        if (!formData.street.trim()) {
            errors.street = 'Street address is required';
        }
        if (!formData.city.trim()) {
            errors.city = 'City is required';
        }
        if (!formData.state.trim()) {
            errors.state = 'State is required';
        }
        if (!formData.zipCode.trim()) {
            errors.zipCode = 'ZIP code is required';
        } else if (!/^\d{5}(-\d{4})?$/.test(formData.zipCode)) {
            errors.zipCode = 'Invalid ZIP code format';
        }
        if (!formData.country.trim()) {
            errors.country = 'Country is required';
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    /**
     * Handle form submission
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // Create user on-the-fly with email and name from form
            const userResponse = await fetch('http://localhost:3001/api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    name: formData.name,
                    role: 'customer'
                })
            });

            const userData = await userResponse.json();

            if (!userData.success) {
                setError('Failed to create user account. Please try again.');
                return;
            }

            const userId = userData.data._id;

            const orderData = {
                userId,
                items: items.map((item) => ({
                    productId: item.product._id,
                    quantity: item.quantity,
                })),
                shippingAddress: {
                    street: formData.street,
                    city: formData.city,
                    state: formData.state,
                    zipCode: formData.zipCode,
                    country: formData.country,
                },
            };

            const response = await createOrder(orderData);

            if (response.success) {
                // Clear cart and navigate to confirmation
                clearCart();
                navigate('/order-confirmation', {
                    state: { orderId: response.data._id }
                });
            } else {
                setError('Failed to create order. Please try again.');
            }
        } catch (err) {
            console.error('Order creation error:', err);
            setError('An error occurred while processing your order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    /**
     * Redirect to cart if empty
     */
    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
                <ShoppingCart className="h-24 w-24 text-muted-foreground" />
                <h2 className="text-2xl font-bold">Your cart is empty</h2>
                <p className="text-muted-foreground">Add some products before checking out!</p>
                <Button onClick={() => navigate('/products')}>Browse Products</Button>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>

            <div className="grid gap-8 lg:grid-cols-2">
                {/* Shipping Address Form */}
                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Shipping Address</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Email */}
                                <div className="space-y-2">
                                    <Label htmlFor="email">
                                        Email <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => handleInputChange('email', e.target.value)}
                                        placeholder="john@example.com"
                                        className={formErrors.email ? 'border-destructive' : ''}
                                        autoComplete="email"
                                    />
                                    {formErrors.email && (
                                        <p className="text-sm text-destructive">{formErrors.email}</p>
                                    )}
                                </div>

                                {/* Name */}
                                <div className="space-y-2">
                                    <Label htmlFor="name">
                                        Full Name <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) => handleInputChange('name', e.target.value)}
                                        placeholder="John Doe"
                                        className={formErrors.name ? 'border-destructive' : ''}
                                        autoComplete="name"
                                    />
                                    {formErrors.name && (
                                        <p className="text-sm text-destructive">{formErrors.name}</p>
                                    )}
                                </div>

                                {/* Street Address */}
                                <div className="space-y-2">
                                    <Label htmlFor="street">
                                        Street Address <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="street"
                                        value={formData.street}
                                        onChange={(e) => handleInputChange('street', e.target.value)}
                                        placeholder="123 Main St"
                                        className={formErrors.street ? 'border-destructive' : ''}
                                    />
                                    {formErrors.street && (
                                        <p className="text-sm text-destructive">{formErrors.street}</p>
                                    )}
                                </div>

                                {/* City */}
                                <div className="space-y-2">
                                    <Label htmlFor="city">
                                        City <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="city"
                                        value={formData.city}
                                        onChange={(e) => handleInputChange('city', e.target.value)}
                                        placeholder="New York"
                                        className={formErrors.city ? 'border-destructive' : ''}
                                    />
                                    {formErrors.city && (
                                        <p className="text-sm text-destructive">{formErrors.city}</p>
                                    )}
                                </div>

                                {/* State and ZIP */}
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="state">
                                            State <span className="text-destructive">*</span>
                                        </Label>
                                        <Input
                                            id="state"
                                            value={formData.state}
                                            onChange={(e) => handleInputChange('state', e.target.value)}
                                            placeholder="NY"
                                            className={formErrors.state ? 'border-destructive' : ''}
                                        />
                                        {formErrors.state && (
                                            <p className="text-sm text-destructive">{formErrors.state}</p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="zipCode">
                                            ZIP Code <span className="text-destructive">*</span>
                                        </Label>
                                        <Input
                                            id="zipCode"
                                            value={formData.zipCode}
                                            onChange={(e) => handleInputChange('zipCode', e.target.value)}
                                            placeholder="10001"
                                            className={formErrors.zipCode ? 'border-destructive' : ''}
                                        />
                                        {formErrors.zipCode && (
                                            <p className="text-sm text-destructive">{formErrors.zipCode}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Country */}
                                <div className="space-y-2">
                                    <Label htmlFor="country">
                                        Country <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="country"
                                        value={formData.country}
                                        onChange={(e) => handleInputChange('country', e.target.value)}
                                        placeholder="United States"
                                        className={formErrors.country ? 'border-destructive' : ''}
                                    />
                                    {formErrors.country && (
                                        <p className="text-sm text-destructive">{formErrors.country}</p>
                                    )}
                                </div>

                                {/* Error Message */}
                                {error && (
                                    <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-md">
                                        <AlertCircle className="h-5 w-5" />
                                        <p className="text-sm">{error}</p>
                                    </div>
                                )}
                            </form>
                        </CardContent>
                    </Card>
                </div>

                {/* Order Summary */}
                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Order Items */}
                            <div className="space-y-3">
                                {items.map(({ product, quantity }) => (
                                    <div key={product._id} className="flex justify-between text-sm">
                                        <div className="flex-1">
                                            <p className="font-medium">{product.name}</p>
                                            <p className="text-muted-foreground">Qty: {quantity}</p>
                                        </div>
                                        <p className="font-medium">${(product.price * quantity).toFixed(2)}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t pt-4">
                                <div className="flex justify-between text-lg font-bold">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex flex-col gap-2">
                            <Button
                                className="w-full"
                                size="lg"
                                onClick={handleSubmit}
                                disabled={loading}
                            >
                                {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                                {loading ? 'Processing...' : 'Place Order'}
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => navigate('/cart')}
                                disabled={loading}
                            >
                                Back to Cart
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}

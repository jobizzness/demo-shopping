/**
 * Order Confirmation Page Component
 * 
 * Displays success message after order creation
 * Shows order ID and provides navigation options
 */

import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { CheckCircle } from 'lucide-react';
import { useEffect } from 'react';

export default function OrderConfirmationPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const orderId = location.state?.orderId;

    /**
     * Redirect to home if no order ID is present
     */
    useEffect(() => {
        if (!orderId) {
            navigate('/');
        }
    }, [orderId, navigate]);

    if (!orderId) {
        return null;
    }

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="rounded-full bg-green-100 p-3">
                            <CheckCircle className="h-12 w-12 text-green-600" />
                        </div>
                    </div>
                    <CardTitle className="text-3xl mb-2">Thank You!</CardTitle>
                    <p className="text-xl text-muted-foreground">Your order has been confirmed</p>
                </CardHeader>
                <CardContent className="space-y-6 text-center">
                    <div>
                        <p className="text-muted-foreground mb-4">
                            We've received your order and will start processing it right away.
                        </p>
                        <div className="bg-muted p-4 rounded-md inline-block">
                            <p className="text-sm text-muted-foreground">Order Number</p>
                            <p className="font-mono font-bold text-lg">{orderId}</p>
                        </div>
                    </div>

                    <div className="border-t pt-4">
                        <h3 className="font-semibold mb-2">What's Next?</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <p>📧 You'll receive an email confirmation shortly</p>
                            <p>📦 We'll notify you when your order ships</p>
                            <p>🎉 Thank you for shopping with us!</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                        <Link to="/products">
                            <Button size="lg">Continue Shopping</Button>
                        </Link>
                        <Link to="/">
                            <Button variant="outline" size="lg">
                                Back to Home
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

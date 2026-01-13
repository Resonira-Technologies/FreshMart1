import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { RecommendedProducts } from '@/components/products/RecommendedProducts';

const OrderSuccess = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">

            <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
                {/* CSS Based Animation */}
                <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent animate-pulse" />
            </div>

            <div className="bg-card p-8 rounded-2xl shadow-xl border border-border text-center max-w-md w-full animate-in zoom-in-50 duration-500">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-scale-in">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                </div>

                <h1 className="text-2xl font-bold text-foreground mb-2">Order Placed Successfully!</h1>
                <p className="text-muted-foreground mb-6">
                    Thank you for your purchase. Your order <span className="font-mono font-medium text-foreground">#{orderId}</span> has been confirmed.
                </p>

                <div className="bg-muted/50 rounded-lg p-4 mb-8 text-sm text-left">
                    <p className="flex justify-between mb-2">
                        <span className="text-muted-foreground">Estimated Delivery</span>
                        <span className="font-medium">Tomorrow, 10 AM - 2 PM</span>
                    </p>
                    <p className="flex justify-between">
                        <span className="text-muted-foreground">Payment Method</span>
                        <span className="font-medium">UPI</span>
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <Button
                        size="lg"
                        variant="hero"
                        className="w-full gap-2"
                        onClick={() => navigate('/')}
                    >
                        <ShoppingBag className="w-4 h-4" />
                        Continue Shopping
                    </Button>
                    <Button
                        variant="ghost"
                        className="w-full gap-2"
                        onClick={() => navigate('/profile')}
                    >
                        View Order Details
                        <ArrowRight className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            <div className="mt-8 w-full max-w-md animate-in slide-in-from-bottom-8 delay-300 fill-mode-forwards opacity-0" style={{ animationDelay: '500ms' }}>
                <RecommendedProducts limit={3} title="Don't forget for next time" />
            </div>
        </div>
    );
};

export default OrderSuccess;

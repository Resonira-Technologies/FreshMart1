import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Check, CreditCard, Truck, Wallet, MapPin, Plus } from 'lucide-react';
import { toast } from 'sonner';

const Checkout = () => {
    const { user, isGuest } = useAuth();
    const { items, subtotal, tax, deliveryCharge, discount, finalTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
        user?.addresses?.[0]?.id || null
    );
    const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
    const [isProcessing, setIsProcessing] = useState(false);

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
                <Button onClick={() => navigate('/')}>Continue Shopping</Button>
            </div>
        );
    }

    const handlePlaceOrder = () => {
        if (!isGuest && !selectedAddressId) {
            toast.error("Please select a delivery address.");
            return;
        }

        setIsProcessing(true);

        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            // In a real app, we'd send order data to backend here
            clearCart();
            const orderId = Math.random().toString(36).substring(7).toUpperCase();
            navigate(`/order-success/${orderId}`);
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-muted/30 pb-20">
            <div className="container mx-auto px-4 py-8">
                <h1 className="font-display text-3xl font-bold mb-8">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Address & Payment */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* 1. Delivery Address */}
                        <section className="bg-card rounded-xl p-6 shadow-sm border border-border">
                            <div className="flex items-center gap-2 mb-4">
                                <MapPin className="text-primary w-5 h-5" />
                                <h2 className="text-xl font-semibold">Delivery Address</h2>
                            </div>

                            {!isGuest ? (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {user?.addresses.map((addr) => (
                                            <div
                                                key={addr.id}
                                                className={`cursor-pointer rounded-lg border-2 p-4 transition-all ${selectedAddressId === addr.id
                                                    ? 'border-primary bg-primary/5'
                                                    : 'border-border hover:border-primary/50'
                                                    }`}
                                                onClick={() => setSelectedAddressId(addr.id)}
                                            >
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h3 className="font-medium">{addr.type}</h3>
                                                        <p className="text-sm text-muted-foreground mt-1">
                                                            {addr.line1}, {addr.city} <br />
                                                            {addr.state} - {addr.zip}
                                                        </p>
                                                    </div>
                                                    {selectedAddressId === addr.id && (
                                                        <div className="bg-primary rounded-full p-1">
                                                            <Check className="w-3 h-3 text-primary-foreground" />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}

                                        {/* Add New Address Button (Mock) */}
                                        <button className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border rounded-lg p-4 hover:bg-muted/50 transition-colors h-full min-h-[120px]">
                                            <Plus className="w-6 h-6 text-muted-foreground" />
                                            <span className="text-sm font-medium text-muted-foreground">Add New Address</span>
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <p className="text-sm text-muted-foreground mb-4">
                                        You are checking out as a guest. Please provide delivery details.
                                    </p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* Mock guest inputs */}
                                        <input type="text" placeholder="Full Name" className="w-full p-2 border rounded-md" />
                                        <input type="text" placeholder="Mobile Number" className="w-full p-2 border rounded-md" />
                                        <input type="text" placeholder="Street Address" className="w-full p-2 border rounded-md md:col-span-2" />
                                        <input type="text" placeholder="City" className="w-full p-2 border rounded-md" />
                                        <input type="text" placeholder="ZIP Code" className="w-full p-2 border rounded-md" />
                                    </div>
                                </div>
                            )}
                        </section>

                        {/* 2. Payment Method */}
                        <section className="bg-card rounded-xl p-6 shadow-sm border border-border">
                            <div className="flex items-center gap-2 mb-4">
                                <CreditCard className="text-primary w-5 h-5" />
                                <h2 className="text-xl font-semibold">Payment Method</h2>
                            </div>

                            <div className="space-y-3">
                                {/* UPI */}
                                <div
                                    className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'upi' ? 'border-primary bg-primary/5' : 'border-border'
                                        }`}
                                    onClick={() => setPaymentMethod('upi')}
                                >
                                    <div className="p-2 bg-white rounded-md border">
                                        <Wallet className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-medium">UPI (Google Pay, PhonePe, Paytm)</h3>
                                        {paymentMethod === 'upi' && (
                                            <div className="mt-3 animate-in slide-in-from-top-2">
                                                <input
                                                    type="text"
                                                    placeholder="Enter UPI ID (e.g. name@okhdfcbank)"
                                                    className="w-full max-w-sm p-2 text-sm border rounded-md"
                                                />
                                            </div>
                                        )}
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'upi' ? 'border-primary' : 'border-muted-foreground'
                                        }`}>
                                        {paymentMethod === 'upi' && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                                    </div>
                                </div>

                                {/* Card */}
                                <div
                                    className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-border'
                                        }`}
                                    onClick={() => setPaymentMethod('card')}
                                >
                                    <div className="p-2 bg-white rounded-md border">
                                        <CreditCard className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-medium">Credit / Debit Card</h3>
                                        {paymentMethod === 'card' && (
                                            <div className="mt-3 grid gap-3 animate-in slide-in-from-top-2 max-w-sm">
                                                <input type="text" placeholder="Card Number" className="w-full p-2 text-sm border rounded-md" />
                                                <div className="grid grid-cols-2 gap-3">
                                                    <input type="text" placeholder="MM/YY" className="w-full p-2 text-sm border rounded-md" />
                                                    <input type="text" placeholder="CVV" className="w-full p-2 text-sm border rounded-md" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-primary' : 'border-muted-foreground'
                                        }`}>
                                        {paymentMethod === 'card' && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                                    </div>
                                </div>

                                {/* COD */}
                                <div
                                    className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-border'
                                        }`}
                                    onClick={() => setPaymentMethod('cod')}
                                >
                                    <div className="p-2 bg-white rounded-md border">
                                        <Truck className="w-5 h-5 text-green-600" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-medium">Cash on Delivery</h3>
                                        <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-primary' : 'border-muted-foreground'
                                        }`}>
                                        {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-1">
                        <section className="bg-card rounded-xl p-6 shadow-sm border border-border sticky top-24">
                            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

                            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-3">
                                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover" />
                                        <div className="flex-1 text-sm">
                                            <p className="font-medium line-clamp-1">{item.name}</p>
                                            <p className="text-muted-foreground">{item.quantity} x   ر.ق {item.price}</p>
                                        </div>
                                        <p className="font-semibold text-sm">  ر.ق {item.price * item.quantity}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-2 border-t border-border pt-4 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>  ر.ق {subtotal}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Tax</span>
                                    <span>  ر.ق {tax}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Delivery</span>
                                    <span className={deliveryCharge === 0 ? 'text-success' : ''}>
                                        {deliveryCharge === 0 ? 'FREE' : `  ر.ق ${deliveryCharge}`}
                                    </span>
                                </div>
                                {discount > 0 && (
                                    <div className="flex justify-between text-success">
                                        <span>Discount</span>
                                        <span>-  ر.ق {discount}</span>
                                    </div>
                                )}
                                <div className="flex justify-between border-t border-border pt-2 text-base font-bold">
                                    <span>Total Amount</span>
                                    <span className="text-primary">  ر.ق {finalTotal}</span>
                                </div>
                            </div>

                            <Button
                                className="w-full mt-6"
                                size="lg"
                                variant="hero"
                                onClick={handlePlaceOrder}
                                disabled={isProcessing}
                            >
                                {isProcessing ? 'Processing...' : `Place Order •   ر.ق ${finalTotal}`}
                            </Button>

                            <p className="text-xs text-center text-muted-foreground mt-4">
                                By placing your order, you agree to our Terms of Service and Privacy Policy.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;

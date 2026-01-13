import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { RecommendedProducts } from '@/components/products/RecommendedProducts';

export function CartSidebar() {
  const navigate = useNavigate();
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    tax,
    deliveryCharge,
    discount,
    finalTotal,
    applyCoupon,
    removeCoupon,
    couponCode
  } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50 transition-opacity duration-300",
          isCartOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Sidebar */}
      <div
        className={cn(
          "fixed right-0 top-0 h-full w-full max-w-md bg-card z-50 shadow-xl transition-transform duration-300 ease-out flex flex-col",
          isCartOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="font-display text-xl font-bold text-foreground">Your Cart</h2>
            <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full">
              {items.length} items
            </span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsCartOpen(false)}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">Your cart is empty</h3>
              <p className="text-sm text-muted-foreground">Add some fresh groceries to get started!</p>
              <Button variant="default" className="mt-4" onClick={() => setIsCartOpen(false)}>
                Start Shopping
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 bg-muted/30 rounded-lg p-3 animate-fade-in"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100';
                  }}
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground text-sm line-clamp-1">{item.name}</h4>
                  <p className="text-xs text-muted-foreground">{item.unit}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-foreground">  ر.ق {item.price * item.quantity}</span>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-destructive hover:text-destructive"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-4 space-y-4 bg-card">
            {/* Coupon Code */}
            {!couponCode ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon Code"
                  className="flex-1 h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      const target = e.target as HTMLInputElement;
                      if (applyCoupon(target.value)) {
                        target.value = '';
                      } else {
                        // In a real app, would show toast error
                      }
                    }
                  }}
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                    applyCoupon(input.value);
                  }}
                >
                  Apply
                </Button>
              </div>
            ) : (
              <div className="flex items-center justify-between bg-secondary/20 p-2 rounded-md border border-secondary">
                <span className="text-sm font-medium text-secondary-foreground">
                  Coupon: {couponCode}
                </span>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={removeCoupon}>
                  <X className="w-3 h-3" />
                </Button>
              </div>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium text-foreground">  ر.ق {subtotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Tax (5%)</span>
                <span className="font-medium text-foreground">  ر.ق {tax}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Delivery</span>
                {deliveryCharge === 0 ? (
                  <span className="text-success font-medium">FREE</span>
                ) : (
                  <span className="font-medium text-foreground">  ر.ق {deliveryCharge}</span>
                )}
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between text-success">
                  <span>Discount</span>
                  <span className="font-medium">-  ر.ق {discount}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-lg border-t border-border pt-3">
              <span className="font-semibold text-foreground">Total</span>
              <span className="font-bold text-primary">  ر.ق {finalTotal}</span>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={clearCart}>
                Clear Cart
              </Button>
              <Button
                variant="hero"
                size="lg"
                className="flex-1"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/checkout'); // Use navigate from react-router-dom
                }}
              >
                Checkout
              </Button>
            </div>
          </div>
        )}

        {/* Recommendations */}
        {items.length > 0 && (
          <div className="p-4 bg-muted/30 border-t border-border">
            <RecommendedProducts limit={2} title="Complete your basket" />
          </div>
        )}
      </div>
    </>
  );
}

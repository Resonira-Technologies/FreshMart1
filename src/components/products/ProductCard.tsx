import { Plus, Minus, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { items, addToCart, updateQuantity } = useCart();
  const cartItem = items.find((item) => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group bg-card rounded-xl border border-border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted/30">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300';
          }}
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {discount > 0 && (
            <span className="bg-secondary text-secondary-foreground text-xs font-bold px-2 py-1 rounded-md">
              {discount}% OFF
            </span>
          )}
          {!product.inStock && (
            <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-md">
              Out of Stock
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-warning text-warning" />
          <span className="text-sm font-medium text-foreground">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviews})</span>
        </div>

        {/* Name & Category */}
        <div>
          {product.brand && (
            <p className="text-[10px] uppercase tracking-wider text-primary font-bold mb-1">
              {product.brand}
            </p>
          )}
          <h3 className="font-semibold text-foreground line-clamp-2 leading-snug">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-1">{product.unit}</p>
        </div>

        {/* Price & Cart */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">  ر.ق {product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ر.ق {product.originalPrice}
              </span>
            )}
          </div>

          {product.inStock ? (
            quantity === 0 ? (
              <Button
                variant="default"
                size="sm"
                onClick={() => addToCart(product)}
                className="gap-1"
              >
                <Plus className="w-4 h-4" />
                Add
              </Button>
            ) : (
              <div className="flex items-center gap-1 bg-primary rounded-lg p-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-primary-foreground hover:bg-primary/80"
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-6 text-center text-sm font-bold text-primary-foreground">
                  {quantity}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-primary-foreground hover:bg-primary/80"
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            )
          ) : (
            <Button variant="outline" size="sm" disabled>
              Unavailable
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

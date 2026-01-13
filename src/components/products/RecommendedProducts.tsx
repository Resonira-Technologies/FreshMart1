import { useMemo } from 'react';
import { products, Product } from '@/data/products';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

interface RecommendedProductsProps {
    limit?: number;
    layout?: 'grid' | 'carousel';
    title?: string;
}

export function RecommendedProducts({ limit = 3, layout = 'grid', title = "You might also like" }: RecommendedProductsProps) {
    const { items, addToCart } = useCart();

    // Mock "AI" Logic:
    // 1. Analyze categories in cart.
    // 2. Suggest items from complementary categories (e.g., Rice -> Spices, Dal).
    // 3. Fallback to "Popular" or "Trending" if cart empty.
    const recommendations = useMemo(() => {
        const cartCategories = new Set(items.map(i => i.category));
        const cartIds = new Set(items.map(i => i.id));

        let suggested: Product[] = [];

        // Rule 1: If cart has Rice/Atta, suggest Pulses/Spices
        if (cartCategories.has('Rice & Atta')) {
            suggested = [...suggested, ...products.filter(p => p.category === 'Pulses')];
        }

        // Rule 2: If cart has Fruits, suggest Dry Fruits
        if (cartCategories.has('Fruits & Veggies')) {
            suggested = [...suggested, ...products.filter(p => p.category === 'Dry Fruits')];
        }

        // Rule 3: General Popular items (fallback)
        const popular = products.filter(p => p.rating >= 4.5);
        suggested = [...suggested, ...popular];

        // Deduplicate and remove items already in cart
        const unique = suggested.filter(p => !cartIds.has(p.id));

        // Shuffle and slice
        return unique.sort(() => 0.5 - Math.random()).slice(0, limit);

    }, [items, limit]);

    if (recommendations.length === 0) return null;

    return (
        <div className="space-y-4">
            {title && <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">{title}</h3>}

            <div className={`grid gap-4 ${layout === 'grid' ? 'grid-cols-1' : 'flex overflow-x-auto pb-2 snap-x'}`}>
                {recommendations.map(product => (
                    <div
                        key={product.id}
                        className={`bg-card border border-border rounded-lg p-3 flex gap-3 items-center group relative overflow-hidden ${layout === 'carousel' ? 'min-w-[240px] snap-center' : ''}`}
                    >
                        <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-md" />
                        <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm line-clamp-1">{product.name}</h4>
                            <div className="flex items-center gap-1 mt-1">
                                <span className="text-xs font-bold">  ر.ق {product.price}</span>
                                {product.originalPrice && (
                                    <span className="text-[10px] text-muted-foreground line-through">  ر.ق {product.originalPrice}</span>
                                )}
                            </div>
                        </div>
                        <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8 rounded-full shadow-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                            onClick={() => {
                                addToCart(product);
                                toast.success(`Added ${product.name} to cart`);
                            }}
                        >
                            <Plus className="w-4 h-4" />
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    );
}

import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProductGrid } from '@/components/products/ProductGrid';
import { CartSidebar } from '@/components/cart/CartSidebar';
import { products } from '@/data/products';
import { Tag, Zap, Percent, Gift, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Offers = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Products with discounts
  const discountedProducts = useMemo(() => {
    return products.filter(p => p.originalPrice && p.inStock);
  }, []);

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return discountedProducts;
    return discountedProducts.filter((product) => 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.subcategory.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, discountedProducts]);

  const offers = [
    {
      title: "Fresh Fruits",
      discount: "25% OFF",
      description: "On all seasonal fruits",
      bg: "from-orange-500/20 to-yellow-500/20",
      image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400",
      icon: Gift
    },
    {
      title: "Organic Veggies",
      discount: "30% OFF",
      description: "Farm fresh vegetables",
      bg: "from-green-500/20 to-emerald-500/20",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400",
      icon: Tag
    },
    {
      title: "Dry Fruits",
      discount: "20% OFF",
      description: "Premium quality nuts",
      bg: "from-amber-500/20 to-orange-500/20",
      image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400",
      icon: Percent
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-r from-secondary/20 via-background to-primary/10 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center">
                <Zap className="w-7 h-7 text-secondary" />
              </div>
              <div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  Today's Best Offers
                </h1>
                <p className="text-muted-foreground mt-1">
                  Grab amazing deals before they expire!
                </p>
              </div>
            </div>

            {/* Countdown Banner */}
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-border/50 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Clock className="w-6 h-6 text-secondary animate-pulse" />
                <div>
                  <p className="text-sm text-muted-foreground">Offers expire in</p>
                  <p className="font-display text-xl font-bold text-foreground">23:45:12</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                  {discountedProducts.length} Items on Sale
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Offer Cards */}
        <section className="container mx-auto px-4 py-10">
          <h2 className="font-display text-2xl font-bold text-foreground mb-6">Featured Deals</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {offers.map((offer, index) => (
              <div
                key={index}
                className={`relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br ${offer.bg} border border-border/50 group hover:shadow-elegant transition-all duration-300 animate-slide-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <offer.icon className="w-5 h-5 text-secondary" />
                    <span className="text-secondary font-bold text-xl">{offer.discount}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">{offer.title}</h3>
                  <p className="text-muted-foreground mb-4">{offer.description}</p>
                  <Button variant="default" size="sm">
                    Shop Now
                  </Button>
                </div>
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="absolute right-0 bottom-0 w-36 h-36 object-cover rounded-tl-3xl opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Discounted Products Grid */}
        <div className="container mx-auto px-4 pb-10">
          <ProductGrid products={filteredProducts} title="All Discounted Products" />
        </div>
      </main>

      <Footer />
      <CartSidebar />
    </div>
  );
};

export default Offers;

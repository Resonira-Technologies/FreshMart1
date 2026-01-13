import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { CategoryNav } from '@/components/layout/CategoryNav';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { OffersSection } from '@/components/home/OffersSection';
import { ProductGrid } from '@/components/products/ProductGrid';
import { CartSidebar } from '@/components/cart/CartSidebar';
import { FilterSidebar } from '@/components/products/FilterSidebar';
import { products, categories } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Filter } from 'lucide-react';
import { FmcgCategories } from '@/components/home/FmcgCategories';

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Filter States
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [sortBy, setSortBy] = useState('popular');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products;

    // 1. Search & Category
    result = result.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.subcategory.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    // 2. Brand Filter
    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }

    // 3. Price Filter
    result = result.filter(p => p.price <= priceRange[1]);

    // 4. Sorting
    switch (sortBy) {
      case 'price_low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        // Mock newness by ID mostly, or just shuffle/reverse
        result = [...result].reverse();
        break;
      case 'popular':
      default:
        result = [...result].sort((a, b) => b.reviews - a.reviews);
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, selectedBrands, priceRange, sortBy]);

  const featuredProducts = useMemo(() => {
    return products.filter(p => p.originalPrice && p.inStock).slice(0, 10);
  }, []);

  const currentCategoryName = selectedCategory
    ? categories.find(c => c.id === selectedCategory)?.name
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <CategoryNav selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />

      <main className="flex-1">
        {/* Show hero only when no search/category is active */}
        {!searchQuery && !selectedCategory && (
          <>
            <HeroSection />
            <div className="container mx-auto px-4">
              <CategoryShowcase onSelectCategory={setSelectedCategory} />
              <div className="my-12">
                <FmcgCategories />
              </div>
              <OffersSection />
              <ProductGrid products={featuredProducts} title="Best Deals" />
            </div>
          </>
        )}

        {/* Show filtered results (Search or Category) */}
        {(searchQuery || selectedCategory) && (
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filter Sidebar */}
              <FilterSidebar
                products={products}
                selectedBrands={selectedBrands}
                setSelectedBrands={setSelectedBrands}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                sortBy={sortBy}
                setSortBy={setSortBy}
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
              />

              <div className="flex-1">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    {searchQuery
                      ? `Search results for "${searchQuery}"`
                      : currentCategoryName || 'All Products'}
                    <span className="ml-2 text-sm font-normal text-muted-foreground">
                      ({filteredProducts.length} items)
                    </span>
                  </h2>
                  <Button
                    variant="outline"
                    className="lg:hidden"
                    onClick={() => setIsFilterOpen(true)}
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                  </Button>
                </div>

                <ProductGrid products={filteredProducts} />
              </div>
            </div>
          </div>
        )}

        {/* Show all products when no filter */}
        {!searchQuery && !selectedCategory && (
          <div className="container mx-auto px-4 pb-8">
            {/* We can hide this duplicate all products grid since we have sections above, 
                 or we can show it. Let's keep it but maybe apply filters here too if user clears search but keeps filters? 
                 For now, keeping logic simple: If homepage, show curated sections. If Search/Cat, show filtered grid. */}
          </div>
        )}
      </main>

      <Footer />
      <CartSidebar />
    </div>
  );
};

export default Index;

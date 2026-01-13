import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { CategoryNav } from '@/components/layout/CategoryNav';
import { Footer } from '@/components/layout/Footer';
import { ProductGrid } from '@/components/products/ProductGrid';
import { CartSidebar } from '@/components/cart/CartSidebar';
import { products, categories } from '@/data/products';
import { ShoppingBag } from 'lucide-react';

const Products = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.subcategory.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const currentCategoryName = selectedCategory
    ? categories.find(c => c.id === selectedCategory)?.name
    : 'All Products';

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <CategoryNav selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-r from-primary/10 via-background to-accent/10 py-10 md:py-14">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center">
                <ShoppingBag className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  {searchQuery ? `Results for "${searchQuery}"` : currentCategoryName}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {filteredProducts.length} products available
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <div className="container mx-auto px-4 py-8">
          <ProductGrid products={filteredProducts} />
        </div>
      </main>

      <Footer />
      <CartSidebar />
    </div>
  );
};

export default Products;

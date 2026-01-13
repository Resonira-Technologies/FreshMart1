import { useState, useRef, useEffect } from 'react';
import { Search, X, ShoppingBag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { products, categories, Product } from '@/data/products';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface SmartSearchProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    className?: string;
}

export function SmartSearch({ searchQuery, setSearchQuery, className }: SmartSearchProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [suggestions, setSuggestions] = useState<{ products: Product[]; categories: any[] }>({
        products: [],
        categories: []
    });
    const containerRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!searchQuery.trim()) {
            setSuggestions({ products: [], categories: [] });
            setIsOpen(false);
            return;
        }

        const lowerQuery = searchQuery.toLowerCase();

        const matchedProducts = products.filter(p =>
            p.name.toLowerCase().includes(lowerQuery) ||
            p.brand?.toLowerCase().includes(lowerQuery)
        ).slice(0, 5);

        const matchedCategories = categories.filter(c =>
            c.name.toLowerCase().includes(lowerQuery) ||
            c.subcategories.some(s => s.toLowerCase().includes(lowerQuery))
        ).slice(0, 3);

        setSuggestions({ products: matchedProducts, categories: matchedCategories });
        setIsOpen(true);
    }, [searchQuery]);

    // Click outside to close
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search for products, brands and more..."
                    className="pl-9 h-10 w-full bg-secondary/50 border-transparent focus:bg-background focus:border-input transition-all"
                    value={searchQuery}
                    onFocus={() => {
                        if (searchQuery.trim()) setIsOpen(true);
                    }}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground hover:text-foreground"
                        onClick={() => {
                            setSearchQuery('');
                            setIsOpen(false);
                        }}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>

            {/* Suggestions Dropdown */}
            {isOpen && (suggestions.products.length > 0 || suggestions.categories.length > 0) && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-popover text-popover-foreground rounded-lg border shadow-lg z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                    {/* Categories */}
                    {suggestions.categories.length > 0 && (
                        <div className="p-2 border-b">
                            <h4 className="text-xs font-semibold text-muted-foreground px-2 py-1 uppercase tracking-wider">
                                Categories
                            </h4>
                            {suggestions.categories.map(cat => (
                                <div
                                    key={cat.id}
                                    className="flex items-center gap-2 p-2 hover:bg-accent hover:text-accent-foreground rounded-md cursor-pointer text-sm"
                                    onClick={() => {
                                        setSearchQuery(cat.name); // Or navigate to category
                                        setIsOpen(false);
                                    }}
                                >
                                    <span className="text-lg">{cat.icon}</span>
                                    <span>{cat.name}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Products */}
                    {suggestions.products.length > 0 && (
                        <div className="p-2">
                            <h4 className="text-xs font-semibold text-muted-foreground px-2 py-1 uppercase tracking-wider">
                                Products
                            </h4>
                            {suggestions.products.map(product => (
                                <div
                                    key={product.id}
                                    className="flex items-center gap-3 p-2 hover:bg-accent hover:text-accent-foreground rounded-md cursor-pointer"
                                    onClick={() => {
                                        setSearchQuery(product.name);
                                        setIsOpen(false);
                                    }}
                                >
                                    <img src={product.image} alt={product.name} className="h-8 w-8 rounded object-cover" />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium line-clamp-1">{product.name}</span>
                                        <span className="text-xs text-muted-foreground">{product.brand}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

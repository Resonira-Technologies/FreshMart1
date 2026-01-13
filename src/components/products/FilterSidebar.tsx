import { useState, useEffect } from 'react';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Product } from '@/data/products';
import { X } from 'lucide-react';

interface FilterSidebarProps {
    products: Product[];
    selectedBrands: string[];
    setSelectedBrands: (brands: string[]) => void;
    priceRange: [number, number];
    setPriceRange: (range: [number, number]) => void;
    sortBy: string;
    setSortBy: (sort: string) => void;
    isOpen: boolean;
    onClose: () => void;
}

export function FilterSidebar({
    products,
    selectedBrands,
    setSelectedBrands,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    isOpen,
    onClose,
}: FilterSidebarProps) {
    // Derive unique brands
    const brands = Array.from(new Set(products.map((p) => p.brand).filter(Boolean))).sort();

    // Calculate max price for slider
    const maxPrice = Math.max(...products.map((p) => p.price), 1000);

    const handleBrandChange = (brand: string) => {
        if (selectedBrands.includes(brand)) {
            setSelectedBrands(selectedBrands.filter((b) => b !== brand));
        } else {
            setSelectedBrands([...selectedBrands, brand]);
        }
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 bottom-0 z-50 w-72 bg-card border-r border-border p-6 shadow-xl transform transition-transform duration-300 ease-in-out lg:relative lg:transform-none lg:translate-x-0 lg:shadow-none lg:border-none lg:w-64 lg:block overflow-y-auto ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="flex items-center justify-between mb-6 lg:hidden">
                    <h2 className="font-display text-xl font-bold">Filters</h2>
                    <Button variant="ghost" size="icon" onClick={onClose}>
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                <div className="space-y-8">
                    {/* Sort By */}
                    <div className="space-y-3">
                        <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                            Sort By
                        </h3>
                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger>
                                <SelectValue placeholder="Sort order" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="popular">Popularity</SelectItem>
                                <SelectItem value="price_low">Price: Low to High</SelectItem>
                                <SelectItem value="price_high">Price: High to Low</SelectItem>
                                <SelectItem value="newest">New Arrivals</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Price Range */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                                Price Range
                            </h3>
                            <span className="text-sm font-medium">  ر.ق 0 -   ر.ق {priceRange[1]}</span>
                        </div>
                        <Slider
                            defaultValue={[maxPrice]}
                            max={maxPrice}
                            step={10}
                            value={[priceRange[1]]}
                            onValueChange={(value) => setPriceRange([0, value[0]])}
                        />
                    </div>

                    {/* Brands */}
                    <div className="space-y-3">
                        <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                            Brands
                        </h3>
                        <div className="space-y-2">
                            {brands.map((brand) => (
                                <div key={brand} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`brand-${brand}`}
                                        checked={selectedBrands.includes(brand)}
                                        onCheckedChange={() => handleBrandChange(brand)}
                                    />
                                    <Label
                                        htmlFor={`brand-${brand}`}
                                        className="text-sm font-normal cursor-pointer"
                                    >
                                        {brand}
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Clear Filters */}
                    <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => {
                            setSelectedBrands([]);
                            setPriceRange([0, maxPrice]);
                            setSortBy('popular');
                        }}
                    >
                        Clear Filters
                    </Button>
                </div>
            </aside>
        </>
    );
}

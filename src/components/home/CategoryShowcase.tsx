import { categories } from '@/data/products';
import { ChevronRight } from 'lucide-react';

interface CategoryShowcaseProps {
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryShowcase({ onSelectCategory }: CategoryShowcaseProps) {
  return (
    <section className="py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
          Shop by Category
        </h2>
        <button className="text-primary font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
          View All <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {categories.map((category, index) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className="group relative aspect-square rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-in hover:-translate-y-1"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-end p-4 text-center">
              <span className="text-3xl mb-1">{category.icon}</span>
              <h3 className="font-semibold text-primary-foreground text-sm leading-tight">
                {category.name}
              </h3>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

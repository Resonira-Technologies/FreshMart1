import { Tag, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export function OffersSection() {
  const navigate = useNavigate();
  const offers = [
    // ... no changes to offers array
    {
      title: "Fresh Fruits",
      discount: "25% OFF",
      description: "On all seasonal fruits",
      bg: "from-orange-500/20 to-yellow-500/20",
      image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400"
    },
    {
      title: "Organic Veggies",
      discount: "30% OFF",
      description: "Farm fresh vegetables",
      bg: "from-green-500/20 to-emerald-500/20",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400"
    },
    {
      title: "Dry Fruits",
      discount: "20% OFF",
      description: "Premium quality nuts",
      bg: "from-amber-500/20 to-orange-500/20",
      image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400"
    }
  ];

  return (
    <section className="py-10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center">
            <Zap className="w-4 h-4 text-secondary" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Today's Best Deals
          </h2>
        </div>
        <Button variant="ghost" className="hidden md:flex" onClick={() => navigate('/offers')}>
          View All Offers
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {offers.map((offer, index) => (
          <div
            key={index}
            className={`relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br ${offer.bg} border border-border/50 group hover:shadow-elegant transition-all duration-300 animate-slide-up cursor-pointer`}
            style={{ animationDelay: `${index * 100}ms` }}
            onClick={() => navigate('/offers')}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="w-4 h-4 text-secondary" />
                <span className="text-secondary font-bold text-lg">{offer.discount}</span>
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-1">{offer.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{offer.description}</p>
              <Button variant="default" size="sm">
                Shop Now
              </Button>
            </div>
            <img
              src={offer.image}
              alt={offer.title}
              className="absolute right-0 bottom-0 w-32 h-32 object-cover rounded-tl-3xl opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500"
            />
          </div>
        ))}
      </div>

      <div className="mt-6 md:hidden">
        <Button variant="outline" className="w-full" onClick={() => navigate('/offers')}>
          View All Offers
        </Button>
      </div>
    </section>
  );
}

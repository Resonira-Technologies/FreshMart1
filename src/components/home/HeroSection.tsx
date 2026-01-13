import { ArrowRight, Truck, Clock, Leaf, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/20">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-40 h-40 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/15 text-primary px-5 py-2.5 rounded-full text-sm font-semibold shadow-sm">
              <Leaf className="w-4 h-4" />
              <span>100% Fresh & Organic</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight">
              Fresh Groceries
              <br />
              <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text">Delivered Daily</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
              Get the freshest vegetables, fruits, and groceries delivered to your doorstep.
              Quality you can trust, prices you'll love.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button
                variant="hero"
                size="xl"
                className="gap-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                onClick={() => navigate('/products')}
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="hover:bg-primary/5 transition-all duration-300"
                onClick={() => navigate('/offers')}
              >
                View Offers
              </Button>
            </div>
          </div>

          {/* Image/Illustration */}
          <div className="relative hidden md:block">
            <div className="relative z-10 animate-float">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600"
                alt="Fresh groceries basket"
                className="w-full max-w-lg mx-auto rounded-3xl shadow-2xl ring-1 ring-border/10"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-card px-4 py-3 rounded-2xl shadow-lg border border-border/50 animate-bounce-subtle">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Truck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Free Delivery</p>
                    <p className="text-sm font-semibold text-foreground">Above   ر.ق 499</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute top-10 right-10 w-24 h-24 bg-secondary/30 rounded-full blur-2xl" />
            <div className="absolute bottom-10 left-10 w-36 h-36 bg-primary/20 rounded-full blur-2xl" />
          </div>
        </div>

        {/* Features Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-10 border-t border-border/30">
          {[
            { icon: Truck, title: "Free Delivery", desc: "Orders above   ر.ق 499" },
            { icon: Clock, title: "Express Delivery", desc: "Under 2 hours" },
            { icon: Leaf, title: "Fresh Products", desc: "Farm to table" },
            { icon: ShieldCheck, title: "Secure Payments", desc: "100% protected" },
          ].map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 rounded-2xl bg-card/50 hover:bg-card hover:shadow-md transition-all duration-300 animate-slide-up cursor-default"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0 shadow-sm">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Search, ShoppingCart, User, Menu, X, Leaf, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SmartSearch } from '@/components/search/SmartSearch';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export function Header({ searchQuery, setSearchQuery }: HeaderProps) {
  const { totalItems, setIsCartOpen } = useCart(); // Reverted to use totalItems
  const { user, isGuest } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center gap-4 px-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-primary rounded-lg p-1.5">
            <ShoppingBag className="w-5 h-5 text-primary-foreground" /> {/* Changed Leaf to ShoppingBag */}
          </div>
          <span className="font-display font-bold text-xl hidden sm:inline-block text-foreground">
            FreshCart {/* Changed FreshMart to FreshCart */}
          </span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-xl mx-auto">
          <SmartSearch
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            className="w-full"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="hidden md:flex items-center gap-2"
            onClick={() => navigate(user ? '/profile' : '/auth')}
          >
            <User className="w-5 h-5" />
            <span>{user ? user.name.split(' ')[0] : (isGuest ? 'Guest' : 'Login')}</span>
          </Button>

          <Button
            variant="cart"
            size="icon"
            className="relative"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-secondary-foreground text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
                {totalItems}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Search & Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden pb-4 px-4 space-y-3 animate-slide-up">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for groceries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 h-11 bg-muted/50 border-border rounded-full"
            />
          </div>
          <Button
            variant="outline"
            className="w-full justify-start gap-2"
            onClick={() => {
              navigate(user ? '/profile' : '/auth');
              setIsMobileMenuOpen(false);
            }}
          >
            <User className="w-5 h-5" />
            <span>{user ? 'My Profile' : (isGuest ? 'Login / Sign Up' : 'Login / Sign Up')}</span>
          </Button>
        </div>
      )}
    </header>
  );
}

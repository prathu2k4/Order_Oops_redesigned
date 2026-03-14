import { useNavigate } from 'react-router';
import { ShoppingCart, Search, UtensilsCrossed } from 'lucide-react';
import { Badge } from './ui/badge';
import { useCart } from '../context/CartContext';
import { Input } from './ui/input';

interface TopNavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function TopNavbar({ searchQuery, onSearchChange }: TopNavbarProps) {
  const navigate = useNavigate();
  const { getTotalItems } = useCart();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => navigate('/')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <UtensilsCrossed className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              OrderOops
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for food or restaurants..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 w-full bg-gray-50 border-gray-200 focus:bg-white focus:border-primary"
              />
            </div>
          </div>

          {/* Cart Icon */}
          <div className="flex items-center gap-4">
            <div 
              className="relative cursor-pointer group" 
              onClick={() => navigate('/cart')}
            >
              <div className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-primary transition-colors" />
              </div>
              {getTotalItems() > 0 && (
                <Badge className="absolute -top-1 -right-1 bg-primary text-white text-xs px-2 py-0.5 min-w-[20px] h-5 flex items-center justify-center">
                  {getTotalItems()}
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search for food or restaurants..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 w-full bg-gray-50 border-gray-200 focus:bg-white focus:border-primary"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}

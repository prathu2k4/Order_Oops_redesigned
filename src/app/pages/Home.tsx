import { useState } from 'react';
import { foodItems, FoodItem, categories } from '../data/mockData';
import { Card, CardContent } from '../components/ui/card';
import { Star, Clock, Plus } from 'lucide-react';
import { TopNavbar } from '../components/TopNavbar';
import { Footer } from '../components/Footer';
import { AddToCartModal } from '../components/AddToCartModal';
import { StickyCartBar } from '../components/StickyCartBar';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { VegIndicator } from '../components/VegIndicator';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';

export function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [vegOnly, setVegOnly] = useState(false);

  // Filter items based on search query, category, and veg filter
  const filteredItems = foodItems.filter(item => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.restaurantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesVeg = !vegOnly || item.isVeg;
    
    return matchesSearch && matchesCategory && matchesVeg;
  });

  const handleItemClick = (item: FoodItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <TopNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <main className="flex-1">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Delicious Food, Delivered Fast
            </h1>
            <p className="text-xl text-white/90 max-w-2xl">
              Order from your favorite restaurants and get it delivered fresh to your doorstep
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar">
                <Button
                  variant={selectedCategory === 'All' ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory('All')}
                  className={selectedCategory === 'All' ? 'bg-primary hover:bg-primary/90' : ''}
                >
                  All
                </Button>
                {categories.map(category => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory(category)}
                    className={selectedCategory === category ? 'bg-primary hover:bg-primary/90' : ''}
                  >
                    {category}
                  </Button>
                ))}
              </div>
              
              {/* Veg Only Toggle */}
              <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                <Switch
                  id="veg-only"
                  checked={vegOnly}
                  onCheckedChange={setVegOnly}
                />
                <Label htmlFor="veg-only" className="cursor-pointer flex items-center gap-2">
                  <VegIndicator isVeg={true} size="sm" />
                  <span className="text-sm font-medium text-gray-700">Veg Only</span>
                </Label>
              </div>
            </div>
          </div>
        </div>

        {/* Food Items Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Results Count */}
          {searchQuery && (
            <div className="mb-6">
              <p className="text-gray-600">
                Found {filteredItems.length} {filteredItems.length === 1 ? 'result' : 'results'} for "{searchQuery}"
              </p>
            </div>
          )}

          {/* Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
            {filteredItems.map((item) => (
              <Card 
                key={item.id}
                className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden border-2 hover:border-primary"
                onClick={() => handleItemClick(item)}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  {item.imageUrl && (
                    <img 
                      src={item.imageUrl} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  )}
                  {/* Quick Add Button */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="sm"
                      className="bg-white text-primary hover:bg-white/90 shadow-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleItemClick(item);
                      }}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-white/90 text-gray-900 backdrop-blur-sm">
                      {item.category}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4">
                  {/* Item Name & Veg Indicator */}
                  <div className="flex items-start gap-2 mb-1">
                    <VegIndicator isVeg={item.isVeg} size="sm" />
                    <h3 className="font-semibold text-lg text-gray-900 line-clamp-1 flex-1">
                      {item.name}
                    </h3>
                  </div>
                  
                  {/* Restaurant Name */}
                  <p className="text-sm text-gray-600 mb-2 line-clamp-1 ml-6">
                    {item.restaurantName}
                  </p>

                  {/* Rating & Delivery Time */}
                  <div className="flex items-center gap-3 mb-3 text-sm ml-6">
                    {item.rating && (
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-gray-900">{item.rating}</span>
                      </div>
                    )}
                    {item.deliveryTime && (
                      <div className="flex items-center gap-1 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span className="text-xs">{item.deliveryTime}</span>
                      </div>
                    )}
                  </div>

                  {/* Price & Add Button */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">₹{item.price}</span>
                      {item.addOns && item.addOns.length > 0 && (
                        <p className="text-xs text-gray-500 mt-1">+ customizations</p>
                      )}
                    </div>
                    <Button
                      size="sm"
                      className="bg-primary hover:bg-primary/90 text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleItemClick(item);
                      }}
                    >
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">No items found</h2>
              <p className="text-gray-600 mb-6">
                {searchQuery 
                  ? `No results for "${searchQuery}". Try a different search.`
                  : 'No items available in this category.'
                }
              </p>
              {searchQuery && (
                <Button onClick={() => setSearchQuery('')}>
                  Clear Search
                </Button>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
      
      {/* Add to Cart Modal */}
      <AddToCartModal 
        item={selectedItem}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedItem(null);
        }}
      />

      {/* Sticky Cart Bar */}
      <StickyCartBar />
    </div>
  );
}
import { useState } from 'react';
import { FoodItem, AddOn } from '../data/mockData';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Star, Clock, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { Badge } from './ui/badge';
import { VegIndicator } from './VegIndicator';

interface AddToCartModalProps {
  item: FoodItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function AddToCartModal({ item, isOpen, onClose }: AddToCartModalProps) {
  const [selectedAddOns, setSelectedAddOns] = useState<AddOn[]>([]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  if (!item) return null;

  const handleAddOnToggle = (addon: AddOn) => {
    const isSelected = selectedAddOns.some(a => a.id === addon.id);
    if (isSelected) {
      setSelectedAddOns(prev => prev.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddOns(prev => [...prev, addon]);
    }
  };

  const calculateTotal = () => {
    const addOnsTotal = selectedAddOns.reduce((sum, addon) => sum + addon.price, 0);
    return (item.price + addOnsTotal) * quantity;
  };

  const handleAddToCart = () => {
    addToCart(item, selectedAddOns, quantity);
    toast.success(`${item.name} added to cart!`, {
      description: `Quantity: ${quantity} | Total: ₹${calculateTotal()}`,
      duration: 3000,
    });
    setSelectedAddOns([]);
    setQuantity(1);
    onClose();
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="sr-only">{item.name}</DialogTitle>
          <DialogDescription className="sr-only">
            Customize your order and add to cart
          </DialogDescription>
        </DialogHeader>

        {/* Item Image */}
        {item.imageUrl && (
          <div className="w-full h-64 rounded-lg overflow-hidden">
            <img 
              src={item.imageUrl} 
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Item Details */}
        <div className="space-y-4">
          <div>
            <div className="flex items-start gap-2">
              <VegIndicator isVeg={item.isVeg} size="md" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900">{item.name}</h2>
                <p className="text-sm text-gray-600 mt-1">{item.restaurantName}</p>
              </div>
            </div>
          </div>

          {/* Rating & Delivery Time */}
          <div className="flex items-center gap-4 text-sm">
            {item.rating && (
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{item.rating}</span>
              </div>
            )}
            {item.deliveryTime && (
              <div className="flex items-center gap-1 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{item.deliveryTime}</span>
              </div>
            )}
            {item.spicyLevel && (
              <Badge variant="outline" className="text-xs">
                {item.spicyLevel}
              </Badge>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600">{item.description}</p>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-900">₹{item.price}</span>
            <span className="text-sm text-gray-500">(base price)</span>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-700">Quantity:</span>
            <div className="flex items-center gap-2 border border-gray-300 rounded-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={decrementQuantity}
                className="h-9 w-9 p-0 hover:bg-gray-100"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={incrementQuantity}
                className="h-9 w-9 p-0 hover:bg-gray-100"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Add-ons */}
          {item.addOns && item.addOns.length > 0 && (
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Customize Your Order (Optional)
              </h3>
              <div className="space-y-2">
                {item.addOns.map((addon) => {
                  const isSelected = selectedAddOns.some(a => a.id === addon.id);
                  return (
                    <div 
                      key={addon.id} 
                      onClick={() => handleAddOnToggle(addon)}
                      className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-primary hover:bg-orange-50 transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <Checkbox
                          id={addon.id}
                          checked={isSelected}
                          onCheckedChange={() => {}} // Handled by parent div onClick
                          className="pointer-events-none"
                        />
                        <span className="text-gray-700 font-medium">
                          {addon.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-900 font-semibold">₹{addon.price}</span>
                        {isSelected && (
                          <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                            <Plus className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Selected Add-ons Summary */}
          {selectedAddOns.length > 0 && (
            <div className="bg-orange-50 border border-primary/20 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Selected Add-ons:</h4>
              <ul className="space-y-1 text-sm">
                {selectedAddOns.map(addon => (
                  <li key={addon.id} className="flex justify-between text-gray-700">
                    <span>{addon.name}</span>
                    <span>₹{addon.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Add to Cart Button */}
          <Button 
            onClick={handleAddToCart}
            className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-white"
          >
            Add {quantity > 1 ? `${quantity} items` : 'to Cart'} - ₹{calculateTotal()}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
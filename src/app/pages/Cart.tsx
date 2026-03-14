import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Trash2, ArrowLeft, Plus, Minus } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { TopNavbar } from '../components/TopNavbar';
import { Footer } from '../components/Footer';
import { VegIndicator } from '../components/VegIndicator';

export function Cart() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getTotal, getTotalItems } = useCart();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleDelete = (uniqueKey: string) => {
    setItemToDelete(uniqueKey);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      removeFromCart(itemToDelete);
      toast.success('Item removed from cart');
      setShowDeleteConfirm(false);
      setItemToDelete(null);
    }
  };

  const subtotal = getTotal();
  const deliveryFee = 40;
  const taxAmount = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxAmount;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <TopNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <main className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/')}
                  className="text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back to Home
                </Button>
                <h1 className="text-2xl font-bold text-gray-900">My Cart</h1>
              </div>
              {getTotalItems() > 0 && (
                <Badge className="bg-primary text-white px-4 py-2">
                  {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'}
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20">
          {cartItems.length > 0 ? (
            <>
              {/* Cart Items */}
              <div className="space-y-4 mb-8">
                {cartItems.map((cartItem) => (
                  <Card key={cartItem.uniqueKey} className="border-2 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        {cartItem.foodItem.imageUrl && (
                          <img 
                            src={cartItem.foodItem.imageUrl} 
                            alt={cartItem.foodItem.name}
                            className="w-24 h-24 object-cover rounded-lg"
                          />
                        )}
                        <div className="flex-1">
                          <div className="flex items-start gap-2 mb-1">
                            <VegIndicator isVeg={cartItem.foodItem.isVeg} size="sm" />
                            <h3 className="font-semibold text-lg">{cartItem.foodItem.name}</h3>
                          </div>
                          <p className="text-sm text-gray-600 mb-2 ml-6">{cartItem.foodItem.restaurantName}</p>
                          
                          {/* Add-ons */}
                          {cartItem.selectedAddOns.length > 0 && (
                            <div className="bg-orange-50 border border-primary/20 rounded-lg p-3 mb-3 ml-6">
                              <p className="text-xs font-semibold text-gray-700 mb-2">Add-ons:</p>
                              <div className="space-y-1">
                                {cartItem.selectedAddOns.map(addon => (
                                  <div key={addon.id} className="flex items-center gap-2 text-xs text-gray-600">
                                    <Plus className="w-3 h-3 text-primary" />
                                    <span>{addon.name}</span>
                                    <span className="font-semibold">₹{addon.price}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-4 ml-6 mb-3">
                            <span className="text-sm font-medium text-gray-700">Quantity:</span>
                            <div className="flex items-center gap-2 border border-gray-300 rounded-lg">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => updateQuantity(cartItem.uniqueKey, cartItem.quantity - 1)}
                                className="h-8 w-8 p-0 hover:bg-gray-100"
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="w-10 text-center font-semibold">{cartItem.quantity}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => updateQuantity(cartItem.uniqueKey, cartItem.quantity + 1)}
                                className="h-8 w-8 p-0 hover:bg-gray-100"
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          {/* Price Breakdown */}
                          <div className="text-sm text-gray-600 space-y-1 ml-6">
                            <div className="flex justify-between">
                              <span>Item Price (x{cartItem.quantity}):</span>
                              <span>₹{cartItem.totalPrice * cartItem.quantity}</span>
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(cartItem.uniqueKey)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Order Summary */}
              <Card className="border-2 border-primary sticky bottom-4">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal ({getTotalItems()} items)</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Delivery Fee</span>
                      <span>₹{deliveryFee}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Taxes & Fees (5%)</span>
                      <span>₹{taxAmount}</span>
                    </div>
                    <div className="border-t pt-3">
                      <div className="flex justify-between text-xl font-bold">
                        <span>Total</span>
                        <span className="text-primary">₹{total}</span>
                      </div>
                    </div>
                  </div>
                  <Button 
                    className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-white"
                    onClick={() => navigate('/checkout')}
                  >
                    Proceed to Checkout
                  </Button>
                </CardContent>
              </Card>
            </>
          ) : (
            <div className="text-center py-20">
              <Card className="max-w-md mx-auto">
                <CardContent className="p-12">
                  <div className="text-6xl mb-4">🛒</div>
                  <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
                  <p className="text-gray-600 mb-6">Add some delicious items to get started!</p>
                  <Button
                    className="bg-primary hover:bg-primary/90 text-white"
                    onClick={() => navigate('/')}
                  >
                    Browse Menu
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      <Footer />

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
          <Card className="max-w-md w-full mx-4 border-2">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4">Remove Item?</h3>
              <p className="text-gray-600 mb-6">Are you sure you want to remove this item from your cart?</p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowDeleteConfirm(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-destructive hover:bg-destructive/90 text-white"
                  onClick={confirmDelete}
                >
                  Remove
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Check, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { TopNavbar } from '../components/TopNavbar';
import { Footer } from '../components/Footer';
import { PaymentModal } from '../components/PaymentModal';
import { SuccessModal } from '../components/SuccessModal';

export function Checkout() {
  const navigate = useNavigate();
  const { cartItems, getTotal, getTotalItems, clearCart } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });

  const subtotal = getTotal();
  const deliveryFee = 40;
  const taxAmount = Math.round(subtotal * 0.05);

  // Real coupon codes
  const validCoupons: Record<string, { discount: number; description: string }> = {
    'SAVE50': { discount: 50, description: '₹50 off on orders' },
    'SAVE100': { discount: 100, description: '₹100 off on orders above ₹500' },
    'FIRST20': { discount: 0.20, description: '20% off on first order' },
  };

  const handleApplyCoupon = () => {
    const coupon = validCoupons[couponCode.toUpperCase()];
    
    if (coupon) {
      let discountValue = 0;
      
      if (couponCode.toUpperCase() === 'FIRST20') {
        // Percentage discount
        discountValue = Math.round(subtotal * coupon.discount);
      } else if (couponCode.toUpperCase() === 'SAVE100' && subtotal < 500) {
        toast.error('Minimum order of ₹500 required for SAVE100');
        return;
      } else {
        // Fixed discount
        discountValue = coupon.discount;
      }
      
      setDiscount(discountValue);
      setAppliedCoupon(couponCode.toUpperCase());
      toast.success(`Coupon applied! You saved ₹${discountValue}`);
    } else {
      toast.error('Invalid coupon code');
    }
  };

  const finalTotal = subtotal + deliveryFee + taxAmount - discount;

  const handlePlaceOrder = () => {
    // Validate form
    if (!formData.name || !formData.phone || !formData.address || !formData.city || !formData.pincode) {
      toast.error('Please fill in all delivery details');
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    // Open payment modal
    setIsPaymentModalOpen(true);
  };

  const handlePaymentConfirm = (paymentMethod: string) => {
    // Generate order ID
    const newOrderId = 'ORD' + Date.now().toString().slice(-8);
    setOrderId(newOrderId);
    
    // Close payment modal and show success BEFORE clearing cart
    setIsPaymentModalOpen(false);
    setIsSuccessModalOpen(true);
    
    // Clear cart after a small delay to prevent re-render issues
    setTimeout(() => {
      clearCart();
    }, 100);
  };

  if (cartItems.length === 0 && !isSuccessModalOpen) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <TopNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <div className="flex-1 flex items-center justify-center">
          <Card className="max-w-md w-full mx-4">
            <CardContent className="p-12 text-center">
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
              <p className="text-gray-600 mb-6">Add items to your cart before checking out</p>
              <Button onClick={() => navigate('/')}>
                Browse Menu
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <TopNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <main className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/cart')}
                className="text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Cart
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Delivery Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Delivery Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Delivery Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      placeholder="Enter your address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input
                        id="pincode"
                        placeholder="Pincode"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Coupon Code */}
              <Card>
                <CardHeader>
                  <CardTitle>Apply Coupon</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      disabled={!!appliedCoupon}
                    />
                    {appliedCoupon ? (
                      <Button variant="outline" className="border-green-500 text-green-600" disabled>
                        <Check className="w-4 h-4 mr-2" />
                        Applied
                      </Button>
                    ) : (
                      <Button onClick={handleApplyCoupon}>
                        Apply
                      </Button>
                    )}
                  </div>
                  <div className="mt-4 space-y-2">
                    <p className="text-sm font-semibold">Available Coupons:</p>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>• SAVE50 - ₹50 off</p>
                      <p>• SAVE100 - ₹100 off (min. ₹500)</p>
                      <p>• FIRST20 - 20% off</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 border-2 border-primary">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Items */}
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {cartItems.map((cartItem) => (
                      <div key={cartItem.uniqueKey} className="text-sm">
                        <div className="flex justify-between font-medium">
                          <span className="text-gray-900">{cartItem.foodItem.name} x{cartItem.quantity}</span>
                          <span className="text-gray-900">₹{cartItem.totalPrice * cartItem.quantity}</span>
                        </div>
                        {cartItem.selectedAddOns.length > 0 && (
                          <div className="text-xs text-gray-500 ml-2 mt-1">
                            + {cartItem.selectedAddOns.map(a => a.name).join(', ')}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal ({getTotalItems()} items)</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Delivery Fee</span>
                      <span>₹{deliveryFee}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Taxes & Fees (5%)</span>
                      <span>₹{taxAmount}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Discount ({appliedCoupon})</span>
                        <span>-₹{discount}</span>
                      </div>
                    )}
                    <div className="border-t pt-2">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span className="text-primary">₹{finalTotal}</span>
                      </div>
                    </div>
                  </div>

                  <Button 
                    className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-white"
                    onClick={handlePlaceOrder}
                  >
                    Place Order
                  </Button>

                  <p className="text-xs text-center text-gray-500">
                    By placing this order, you agree to our terms and conditions
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onPaymentSuccess={handlePaymentConfirm}
        totalAmount={finalTotal}
      />

      {/* Success Modal */}
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        orderId={orderId}
      />
    </div>
  );
}
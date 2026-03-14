import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { CreditCard, Smartphone, Building2, Wallet } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: (paymentMethod: string) => void;
  totalAmount: number;
}

export function PaymentModal({ isOpen, onClose, onPaymentSuccess, totalAmount }: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState('card');
  
  const COD_HANDLING_FEE = 15;
  const finalTotal = selectedMethod === 'cod' ? totalAmount + COD_HANDLING_FEE : totalAmount;

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Cards', icon: CreditCard },
    { id: 'upi', name: 'UPI', icon: Smartphone },
    { id: 'netbanking', name: 'Net Banking', icon: Building2 },
    { id: 'cod', name: 'Cash on Delivery', icon: Wallet },
  ];

  const handleConfirm = () => {
    onPaymentSuccess(selectedMethod);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">
            Select Payment Method
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-500">
            Choose the payment method that suits you best.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Payment Methods */}
          <RadioGroup value={selectedMethod} onValueChange={setSelectedMethod}>
            <div className="space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <div
                    key={method.id}
                    className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedMethod === method.id
                        ? 'border-primary bg-orange-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedMethod(method.id)}
                  >
                    <RadioGroupItem value={method.id} id={method.id} />
                    <Label htmlFor={method.id} className="flex items-center gap-3 cursor-pointer flex-1">
                      <Icon className="w-5 h-5 text-gray-700" />
                      <span className="font-medium text-gray-900">{method.name}</span>
                    </Label>
                  </div>
                );
              })}
            </div>
          </RadioGroup>

          {/* COD Fee Notice */}
          {selectedMethod === 'cod' && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-sm text-amber-900">
                <span className="font-semibold">Note:</span> A handling fee of ₹{COD_HANDLING_FEE} will be added for Cash on Delivery.
              </p>
            </div>
          )}

          {/* Total Amount */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold">₹{totalAmount}</span>
            </div>
            {selectedMethod === 'cod' && (
              <div className="flex justify-between items-center mb-2 text-amber-700">
                <span>Handling Fee (COD)</span>
                <span className="font-semibold">₹{COD_HANDLING_FEE}</span>
              </div>
            )}
            <div className="border-t border-gray-300 pt-2 mt-2">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total Amount</span>
                <span className="text-2xl font-bold text-primary">₹{finalTotal}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirm}
              className="flex-1 bg-primary hover:bg-primary/90 text-white"
            >
              Confirm Payment
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
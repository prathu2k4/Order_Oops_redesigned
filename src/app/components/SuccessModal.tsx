import { useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
}

export function SuccessModal({ isOpen, onClose, orderId }: SuccessModalProps) {
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      // Play success sound
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGGS57OihUBELTqXh8LJkHgU7k9nywnosBSOAzvLciTYIGGW57OmkUBELTqXh8LJjHgU7lNnywnosBSOAzvLdiTUIG2W67OikUBELTqXh8LJiHgU8ldnyxH8tBSeAzvLdiTUIHGS67OmmURELTaXh8LNjHgU8ldnyxH8tBSaAzvLdiTYIHGS76+mlURELTabh8LJiHgU7lNnyxH8tBSaAzvLdiTYIHGW66+mlURELTaXi8LNiHgU7lNnyxH8tBSaAzvLdiTUIHGW66+mlUREKTaXi8LNjHgU8ltnxyoAtBSeBzvLciTYIHGW66+mlUREKTabh8LJiHgU8ldnyxH8tBSaAzvLdiTcIHGW66+mlUBEKTabh8LJiHgU8ldnyxH8tBSeBzvLbiTYIHGW66+mlUBEKTabh8LJiHgU8ldnyxH8tBSeBzvLbiTYIHGW66+mlUBEKTabh8LJiHgU8ldnyxH8tBSeBzvLbiTYIHGW66+mlUBEKTabh8LJiHgU8ldnyxH8tBSeBzvLdiTYIHGa66+mlUBEKTabh8LJiHgU8ldnyxH8tBSeBzvLdiTYIHGa66+mlUBEKTabh8LJiHgU8ldnyxH8tBSeBzvLdiTYIHGa66+mlUBEKTabh8LJiHgU8ldnyxH8tBSeBzvLdiTYIHGa66+mlUBEKTabh8LJiHgU8ldnyxH8tBSeBzvLdiTYIHGa66+mlUBEKTabh8LJiHgU8ldnyxH8tBSeBzvLdiTYIHGa66+mlUBEKTabh8LJiHgU8ldnyxH8tBSeBzvLbiTYIHGa66+mlUBEKTabh8LJiHgU8ldnyx38tBSiBzvLbiTYIHWa66+mlUBEKT6bh8LJiHgU8ldnyx38tBSiBzvLbiTYIHWa66+mlUBEKT6bh8LJiHgU8ldnyx38tBSiBzvLbiTYIHWa66+mlUBEKT6bh8LJiHgU8ldnyx38tBSiBzvLbiTYIHWa66+mlUBEKT6bh8LJiHgU8ldnyx38tBSiBzvLbiTYIHWa66+mlUBEKT6bh8LJiHgU8ldnyx38tBSiBzvLbiTYIHWa66+mlUBEKT6bh8LJiHgU8ldnyx38tBSiBzvLbiTYIHWa66+mlUBEKT6bh8LJiHgU8ldnyx38tBSiBzvLbiTYIHWa66+mlUBEKT6bh8LJiHgU8ldnyx38tBSiB');
      audio.volume = 0.3;
      audio.play().catch(() => {
        // Ignore errors if autoplay is blocked
      });
    }
  }, [isOpen]);

  const handleViewOrder = () => {
    navigate('/tracking');
    onClose();
  };

  const handleContinueShopping = () => {
    navigate('/');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md text-center">
        <DialogDescription className="sr-only">
          Your order has been placed successfully
        </DialogDescription>
        {/* Animated Checkmark */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20,
            duration: 0.6,
          }}
          className="flex justify-center mb-6"
        >
          <div className="relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute inset-0 bg-green-100 rounded-full blur-xl"
            />
            <CheckCircle2 className="w-24 h-24 text-green-600 relative" />
          </div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Order Placed Successfully!
          </h2>
          <p className="text-gray-600 mb-1">
            Thank you for your order
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Order ID: <span className="font-mono font-semibold">{orderId}</span>
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-3"
        >
          <Button
            onClick={handleViewOrder}
            className="w-full bg-primary hover:bg-primary/90 text-white h-12"
          >
            Track Order
          </Button>
          <Button
            onClick={handleContinueShopping}
            variant="outline"
            className="w-full h-12"
          >
            Continue Shopping
          </Button>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

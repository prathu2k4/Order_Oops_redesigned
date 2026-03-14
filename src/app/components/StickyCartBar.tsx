import { useNavigate } from 'react-router';
import { ShoppingCart, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

export function StickyCartBar() {
  const navigate = useNavigate();
  const { getTotalItems, getTotal } = useCart();

  if (getTotalItems() === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t-2 border-primary shadow-2xl"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            {/* Left Side - Cart Info */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-600">
                  {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'}
                </div>
                <div className="text-lg font-bold text-gray-900">
                  Total: ₹{getTotal()}
                </div>
              </div>
            </div>

            {/* Right Side - View Cart Button */}
            <Button
              onClick={() => navigate('/cart')}
              className="bg-primary hover:bg-primary/90 text-white h-12 px-6 text-base font-semibold group"
            >
              View Cart
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

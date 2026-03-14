import { createContext, useContext, useState, ReactNode } from 'react';
import { FoodItem, AddOn } from '../data/mockData';

export interface CartItem {
  foodItem: FoodItem;
  selectedAddOns: AddOn[];
  quantity: number;
  totalPrice: number; // Price for single item with add-ons
  uniqueKey: string; // To differentiate same items with different add-ons
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: FoodItem, selectedAddOns: AddOn[], quantity?: number) => void;
  removeFromCart: (uniqueKey: string) => void;
  updateQuantity: (uniqueKey: string, newQuantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Helper to generate a unique key for item + addons combination
  const generateUniqueKey = (item: FoodItem, selectedAddOns: AddOn[]) => {
    const addonIds = selectedAddOns.map(a => a.id).sort().join(',');
    return `${item.id}-${addonIds}`;
  };

  const addToCart = (item: FoodItem, selectedAddOns: AddOn[], quantity: number = 1) => {
    const addOnsTotal = selectedAddOns.reduce((sum, addon) => sum + addon.price, 0);
    const totalPrice = item.price + addOnsTotal;
    const uniqueKey = generateUniqueKey(item, selectedAddOns);

    setCartItems(prev => {
      const existingItemIndex = prev.findIndex(cartItem => cartItem.uniqueKey === uniqueKey);

      if (existingItemIndex >= 0) {
        // Item exists, increase quantity
        const updated = [...prev];
        updated[existingItemIndex] = {
          ...updated[existingItemIndex],
          quantity: updated[existingItemIndex].quantity + quantity,
        };
        return updated;
      } else {
        // New item
        const newCartItem: CartItem = {
          foodItem: item,
          selectedAddOns,
          quantity,
          totalPrice,
          uniqueKey,
        };
        return [...prev, newCartItem];
      }
    });
  };

  const removeFromCart = (uniqueKey: string) => {
    setCartItems(prev => prev.filter(item => item.uniqueKey !== uniqueKey));
  };

  const updateQuantity = (uniqueKey: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(uniqueKey);
    } else {
      setCartItems(prev =>
        prev.map(item =>
          item.uniqueKey === uniqueKey ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.totalPrice * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, getTotal, getTotalItems }}>
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
      throw new Error('useCart must be used within a CartProvider');
    }
    return context;
  
}

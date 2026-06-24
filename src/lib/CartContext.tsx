import React, { createContext, useContext, useState, ReactNode } from 'react';

// Using a simplified type for product that matches the store's needs
export interface CartProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem {
  product: CartProduct;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: CartProduct, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  cartCount: number;
  calculateSubtotal: () => number;
  calculateDiscount: () => number;
  calculateTotal: () => number;
  
  // Checkout state
  discountCode: string;
  setDiscountCode: (code: string) => void;
  discountApplied: boolean;
  setDiscountApplied: (applied: boolean) => void;
  checkoutComplete: boolean;
  setCheckoutComplete: (complete: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const addToCart = (product: CartProduct, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  };

  const calculateDiscount = () => {
    if (!discountApplied) return 0;
    return Math.floor(calculateSubtotal() * 0.5); // 50% promo reduction
  };

  const calculateTotal = () => {
    const sub = calculateSubtotal();
    const disc = calculateDiscount();
    const delivery = 50;
    const handling = 9;
    
    return sub > 0 ? (sub - disc + delivery + handling) : 0;
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      calculateSubtotal,
      calculateDiscount,
      calculateTotal,
      discountCode,
      setDiscountCode,
      discountApplied,
      setDiscountApplied,
      checkoutComplete,
      setCheckoutComplete
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

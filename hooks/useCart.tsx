'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '../types/product';

interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  incrementItem: (product: Product) => void;
  decrementItem: (productId: string) => void;
  getCartCount: () => number;
  isDrawerOpen: boolean;
  toggleDrawer: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('rosebud-cart');
    if (saved) setCart(JSON.parse(saved));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) localStorage.setItem('rosebud-cart', JSON.stringify(cart));
  }, [cart, isLoaded]);

  const incrementItem = (product: Product) => {
    if (!product?.id) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const decrementItem = (productId: string) => {
    if (!productId || typeof productId !== 'string') return;
    
    setCart((prev) => prev.map((item) => 
      item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
    ).filter(item => item.quantity > 0));
  };

  const getCartCount = () => cart.reduce((sum, item) => sum + (item?.quantity ?? 0), 0);
  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);

  return (
    <CartContext.Provider value={{ 
      // FIX: Only provide the cart once loaded to prevent server-build crashes
      cart: isLoaded ? cart : [], 
      incrementItem, 
      decrementItem, 
      getCartCount, 
      isDrawerOpen, 
      toggleDrawer 
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
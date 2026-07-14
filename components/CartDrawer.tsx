'use client';
import { useCart } from '../hooks/useCart';
import { useState, useEffect } from 'react';

export default function CartDrawer() {
  const [mounted, setMounted] = useState(false);
  const { cart, incrementItem, decrementItem, isDrawerOpen, toggleDrawer } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  // Ensure this component only renders after mounting in the browser
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Safety check: total defaults to 0 if cart is empty/undefined
  const total = cart?.reduce((sum, item) => sum + (item.price * item.quantity), 0) ?? 0;

  const handleCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert('Payment Successful! Thank you for your purchase.');
      toggleDrawer();
    }, 2000);
  };

  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-300 ease-in-out ${isDrawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      {/* Background Dimming */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
        onClick={toggleDrawer}
      ></div>
      
      {/* Drawer Panel */}
      <div className={`absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold">Your Cart</h2>
          <button 
            onClick={toggleDrawer} 
            className="text-gray-500 hover:text-black font-bold"
          >
            Close
          </button>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-grow overflow-y-auto p-6">
          {!cart || cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
              <p className="text-lg">Your cart is empty.</p>
              <button 
                onClick={toggleDrawer} 
                className="mt-4 text-rose-600 font-bold hover:underline"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => (
                <li key={item?.id ?? Math.random()} className="flex justify-between items-center border-b pb-4">
                  <div>
                    <p className="font-medium">{item?.name ?? 'Unknown Item'}</p>
                    <p className="text-rose-600 font-bold">${((item?.price ?? 0) * (item?.quantity ?? 0)).toFixed(2)}</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => item?.id && decrementItem(item.id)}
                      className="bg-gray-200 px-3 py-1 rounded-lg font-bold hover:bg-gray-300 transition-colors"
                    >-</button>
                    
                    <span className="font-bold w-4 text-center">{item?.quantity ?? 0}</span>
                    
                    <button 
                      onClick={() => item && incrementItem(item)}
                      className="bg-gray-200 px-3 py-1 rounded-lg font-bold hover:bg-gray-300 transition-colors"
                    >+</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Checkout Footer */}
        {cart && cart.length > 0 && (
          <div className="border-t p-6 bg-gray-50">
            <div className="flex justify-between text-lg font-bold mb-6">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleCheckout}
              disabled={isProcessing}
              className="w-full bg-rose-600 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all disabled:bg-gray-400"
            >
              {isProcessing ? 'Processing...' : 'Checkout Now'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
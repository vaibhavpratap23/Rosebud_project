'use client';
import { useCart } from '../hooks/useCart';

export default function Navbar() {
  const { getCartCount, toggleDrawer } = useCart();

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-black tracking-tight text-gray-900">
          Rose Bud
        </h1>
        <button 
          onClick={toggleDrawer}
          className="bg-gray-900 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-gray-800 transition-colors"
        >
          Cart ({getCartCount()})
        </button>
      </div>
    </nav>
  );
}
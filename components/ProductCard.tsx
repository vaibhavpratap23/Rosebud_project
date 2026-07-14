'use client';
import { Product } from '../types/product';
import { useCart } from '../hooks/useCart';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  // We use incrementItem here to handle adding to cart and increasing quantity
  const { incrementItem } = useCart();

  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
      {/* Image Container */}
      <div className="relative w-full h-48 mb-4 overflow-hidden rounded-xl">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover" 
        />
      </div>

      {/* Product Details */}
      <h3 className="font-bold text-lg mb-1">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-2">{product.description}</p>
      
      <div className="flex justify-between items-center">
        <span className="text-lg font-bold text-rose-600">${product.price.toFixed(2)}</span>
        <button 
          onClick={() => incrementItem(product)}
          className="bg-gray-900 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-rose-600 transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
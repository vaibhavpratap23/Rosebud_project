'use client';
import { useState } from 'react';
import { mockProducts } from '../lib/mockData';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Create a unique list of categories from the products
  const categories = ['All', ...Array.from(new Set(mockProducts.map(p => p.category || 'Other')))];

  // Logic to filter the products
  const filteredProducts = selectedCategory === 'All' 
    ? mockProducts 
    : mockProducts.filter(p => p.category === selectedCategory);

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Title */}
      <h2 className="text-3xl font-black text-center mb-10 tracking-tight">Our Collection</h2>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap gap-3 mb-10 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all duration-200 ${
              selectedCategory === cat 
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500 py-20">
            No products found in this category.
          </p>
        )}
      </div>
    </main>
  );
}
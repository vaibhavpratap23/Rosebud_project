// lib/mockData.ts
import { Product } from '../types/product';

export const mockProducts: Product[] = [
  // Tees (4 items)
  { id: '1', name: 'Classic White Tee', description: 'Premium cotton.', price: 29.99, imageUrl: '/images/tee1.jpg', category: 'Tees' },
  { id: '2', name: 'Vintage Black Tee', description: 'Soft worn-in feel.', price: 34.99, imageUrl: '/images/tee2.jpg', category: 'Tees' },
  { id: '3', name: 'Navy Crewneck', description: 'Perfect fit.', price: 29.99, imageUrl: '/images/tee3.jpg', category: 'Tees' },
  { id: '4', name: 'Striped Tee', description: 'Casual summer style.', price: 39.99, imageUrl: '/images/tee4.jpg', category: 'Tees' },

  // Totes (4 items)
  { id: '5', name: 'Canvas Tote', description: 'Eco-friendly.', price: 45.00, imageUrl: '/images/tote1.jpg', category: 'Totes' },
  { id: '6', name: 'Leather Tote', description: 'Luxury finish.', price: 85.00, imageUrl: '/images/tote2.jpg', category: 'Totes' },
  { id: '7', name: 'Minimalist Bag', description: 'Clean design.', price: 50.00, imageUrl: '/images/tote3.jpg', category: 'Totes' },
  { id: '8', name: 'Work Tote', description: 'Spacious interior.', price: 65.00, imageUrl: '/images/tote4.jpg', category: 'Totes' },

  // Accessories (4 items)
  { id: '9', name: 'Silk Scarf', description: 'Elegant accessory.', price: 25.00, imageUrl: '/images/acc1.jpg', category: 'Accessories' },
  { id: '10', name: 'Gold Necklace', description: 'Delicate gold chain.', price: 55.00, imageUrl: '/images/acc2.jpg', category: 'Accessories' },
  { id: '11', name: 'Leather Belt', description: 'Genuine leather.', price: 40.00, imageUrl: '/images/acc3.jpg', category: 'Accessories' },
  { id: '12', name: 'Wool Beanie', description: 'Warm and cozy.', price: 30.00, imageUrl: '/images/acc4.jpg', category: 'Accessories' },
];
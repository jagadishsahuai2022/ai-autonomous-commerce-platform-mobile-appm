import type { Product, Recommendation, Order, Cart } from '@/types/api';

const sampleProducts: Product[] = [
  { id: 1, name: 'Sony WH-1000XM5 Wireless Headphones', price: 24990, originalPrice: 29990, imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600', rating: 4.7, reviewCount: 1843, category: 'Audio', brand: 'Sony', inStock: true },
  { id: 2, name: 'Apple AirPods Pro 2', price: 21900, imageUrl: 'https://images.unsplash.com/photo-1606220838315-056192d5e927?w=600', rating: 4.6, reviewCount: 920, category: 'Audio', brand: 'Apple', inStock: true },
  { id: 3, name: 'Bose QuietComfort 45', price: 22500, originalPrice: 26900, imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600', rating: 4.5, reviewCount: 510, category: 'Audio', brand: 'Bose', inStock: true },
  { id: 4, name: 'Samsung Galaxy Buds3 Pro', price: 17900, imageUrl: 'https://images.unsplash.com/photo-1606741965509-717b9b1eaf4f?w=600', rating: 4.3, reviewCount: 233, category: 'Audio', brand: 'Samsung', inStock: true },
  { id: 5, name: 'JBL Flip 6 Bluetooth Speaker', price: 8999, imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600', rating: 4.4, reviewCount: 740, category: 'Audio', brand: 'JBL', inStock: true },
  { id: 6, name: 'Sennheiser Momentum 4', price: 27999, imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600', rating: 4.6, reviewCount: 311, category: 'Audio', brand: 'Sennheiser', inStock: true },
];

export const mock = {
  products: sampleProducts,
  recommendations: (): Recommendation[] => sampleProducts.slice(0, 4).map((p, i) => ({
    product: p,
    score: 0.92 - i * 0.07,
    explanation: { summary: i === 0 ? 'Matches your budget + premium brand preference' : 'Strong reviews, in-stock, fast delivery', componentScores: { budgetFit: 0.9 - i * 0.05, quality: 0.95 - i * 0.04, brandPreference: 1 - i * 0.1, deliverySpeed: 0.85, ratings: 0.88 } },
  })),
  cart: (): Cart => ({
    id: 1,
    items: sampleProducts.slice(0, 2).map((p, i) => ({ id: i + 1, productId: p.id, product: p, quantity: 1 })),
    subtotal: sampleProducts.slice(0, 2).reduce((s, p) => s + p.price, 0),
    total: sampleProducts.slice(0, 2).reduce((s, p) => s + p.price, 0),
    currency: 'INR',
  }),
  orders: (): Order[] => [
    { id: 101, status: 'shipped', items: [{ id: 1, productId: 1, productName: sampleProducts[0]!.name, quantity: 1, unitPrice: sampleProducts[0]!.price, imageUrl: sampleProducts[0]!.imageUrl }], total: sampleProducts[0]!.price, currency: 'INR', createdAt: new Date(Date.now() - 86400000 * 2).toISOString() },
    { id: 102, status: 'delivered', items: [{ id: 2, productId: 5, productName: sampleProducts[4]!.name, quantity: 1, unitPrice: sampleProducts[4]!.price, imageUrl: sampleProducts[4]!.imageUrl }], total: sampleProducts[4]!.price, currency: 'INR', createdAt: new Date(Date.now() - 86400000 * 7).toISOString() },
  ],
};

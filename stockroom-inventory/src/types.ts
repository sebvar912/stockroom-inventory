export interface Product {
  id: string; sku: string; name: string; category: string; stock: number;
  price: number; reorderPoint: number; updatedAt: string;
}
export type ProductInput = Omit<Product, 'id' | 'updatedAt'>;
export type Status = 'In stock' | 'Low stock' | 'Out of stock';
export type Activity = { id: string; message: string; time: string };
export const categories = ['Electronics','Office','Home','Accessories'] as const;
export const statusOf = (p: Product): Status => p.stock === 0 ? 'Out of stock' : p.stock <= p.reorderPoint ? 'Low stock' : 'In stock';
export const money = (n: number) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
export const num = (n: number) => new Intl.NumberFormat('en-US').format(n);
export const date = (s: string) => new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'}).format(new Date(s));

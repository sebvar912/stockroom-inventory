import type { Product, ProductInput } from './types';

const storageKey = 'stockroom-products-v1';
const serverMode = import.meta.env.VITE_API_MODE === 'server';
export const usingServer = serverMode;
async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error ?? 'Unable to complete request. Please try again.');
  }
  return response.json() as Promise<T>;
}
function save(products: Product[]) { localStorage.setItem(storageKey, JSON.stringify(products)); }
function read(): Product[] | null {
  try { const raw = localStorage.getItem(storageKey); const data: unknown = raw ? JSON.parse(raw) : null; return Array.isArray(data) ? (data as Product[]) : null; } catch { return null; }
}
export async function listProducts(): Promise<Product[]> {
  if (serverMode) return request<Product[]>('/api/products');
  const existing = read();
  if (existing) return existing;
  const seed = await request<Product[]>(import.meta.env.BASE_URL + 'api/products.json');
  save(seed); return seed;
}
export async function createProduct(input: ProductInput): Promise<Product> {
  if (serverMode) return request<Product>('/api/products',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input)});
  const products = await listProducts();
  if (products.some(p=>p.sku.toLowerCase()===input.sku.toLowerCase())) throw new Error('This SKU already exists.');
  const p = {...input,id:crypto.randomUUID(),updatedAt:new Date().toISOString()};
  save([p,...products]); return p;
}
export async function updateProduct(id: string,input: ProductInput): Promise<Product> {
  if (serverMode) return request<Product>('/api/products/'+encodeURIComponent(id),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(input)});
  const products = await listProducts();
  if (products.some(p=>p.id!==id && p.sku.toLowerCase()===input.sku.toLowerCase())) throw new Error('This SKU already exists.');
  const p = {...input,id,updatedAt:new Date().toISOString()};
  save(products.map(x=>x.id===id?p:x)); return p;
}
export async function deleteProduct(id:string):Promise<void> {
  if(serverMode){await request('/api/products/'+encodeURIComponent(id),{method:'DELETE'});return;}
  save((await listProducts()).filter(p=>p.id!==id));
}
export async function resetProducts():Promise<Product[]>{
  if(serverMode) return request<Product[]>('/api/products/reset',{method:'POST'});
  localStorage.removeItem(storageKey);return listProducts();
}

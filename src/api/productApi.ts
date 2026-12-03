import { products } from '../data/catalog'
import { mockDelay } from './apiClient'
export const productApi = {
  list: () => mockDelay(products),
  getBySlug: (slug: string) => mockDelay(products.find(p => p.slug === slug)),
  search: (query: string) => mockDelay(products.filter(p => `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(query.toLowerCase()))),
}

import { mockDelay } from './apiClient'
import { brands, categoryDetails, products } from '../data/catalog'
export const categoryApi = { list: () => mockDelay(categoryDetails) }
export const brandApi = { list: () => mockDelay(brands) }
export const authApi = { login: (email: string) => mockDelay({ name: email.split('@')[0], token: 'mock-token' }), register: (name: string) => mockDelay({ name, token: 'mock-token' }) }
export const couponApi = { apply: (code: string) => mockDelay(code.toUpperCase() === 'GLOW15' ? { valid: true, discount: 15 } : { valid: false, discount: 0 }) }
export const orderApi = { create: () => mockDelay({ orderId: `VLR${Date.now().toString().slice(-8)}` }) }
export const reviewApi = { list: () => mockDelay([{ name: 'Rhea M.', rating: 5, text: 'Beautiful curation and the packaging felt genuinely special.' }]) }
export const searchApi = { search: (q: string) => mockDelay(products.filter(p => `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q.toLowerCase()))) }

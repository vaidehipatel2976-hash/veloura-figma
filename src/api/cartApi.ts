import { mockDelay } from './apiClient'
import type { CartItem } from '../context/StoreContext'
export const cartApi = { sync: (items: CartItem[]) => mockDelay({ items, synced: true }) }

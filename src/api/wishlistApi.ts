import { mockDelay } from './apiClient'
export const wishlistApi = { sync: (productIds: number[]) => mockDelay({ productIds, synced: true }) }

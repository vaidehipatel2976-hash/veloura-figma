export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1'
export const endpoints = { products: '/products', categories: '/categories', brands: '/brands', cart: '/cart', wishlist: '/wishlist', auth: '/auth', orders: '/orders', reviews: '/reviews', coupons: '/coupons', search: '/search' } as const

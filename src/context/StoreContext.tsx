import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { Product, products } from '../data/catalog'

export type CartItem = { product: Product; quantity: number; shade?: string; size?: string }
type Store = {
  cart: CartItem[]; wishlist: number[]; toast: string; user: string | null;
  addToCart: (p: Product, qty?: number) => void; removeFromCart: (id: number) => void; updateQuantity: (id: number, qty: number) => void;
  toggleWishlist: (id: number) => void; showToast: (s: string) => void; setUser: (u: string | null) => void; clearCart: () => void;
}
const Context = createContext<Store | null>(null)
const read = <T,>(key: string, fallback: T): T => { try { return JSON.parse(localStorage.getItem(key) || '') } catch { return fallback } }

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => read('veloura-cart', []))
  const [wishlist, setWishlist] = useState<number[]>(() => read('veloura-wishlist', []))
  const [user, setUser] = useState<string | null>(() => read('veloura-user', null))
  const [toast, setToast] = useState('')
  useEffect(() => localStorage.setItem('veloura-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('veloura-wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => localStorage.setItem('veloura-user', JSON.stringify(user)), [user])
  const showToast = (s: string) => { setToast(s); window.setTimeout(() => setToast(''), 2600) }
  const value = useMemo<Store>(() => ({
    cart, wishlist, toast, user,
    addToCart: (p, qty = 1) => { setCart(c => c.some(x => x.product.id === p.id) ? c.map(x => x.product.id === p.id ? { ...x, quantity: x.quantity + qty } : x) : [...c, { product: p, quantity: qty }]); showToast(`${p.name} added to bag`) },
    removeFromCart: id => setCart(c => c.filter(x => x.product.id !== id)),
    updateQuantity: (id, qty) => setCart(c => qty < 1 ? c.filter(x => x.product.id !== id) : c.map(x => x.product.id === id ? { ...x, quantity: qty } : x)),
    toggleWishlist: id => { setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]); showToast(wishlist.includes(id) ? 'Removed from wishlist' : 'Saved to wishlist') },
    showToast, setUser, clearCart: () => setCart([]),
  }), [cart, wishlist, toast, user])
  return <Context.Provider value={value}>{children}</Context.Provider>
}
export const useStore = () => { const v = useContext(Context); if (!v) throw new Error('StoreProvider missing'); return v }
export const wishlistProducts = (ids: number[]) => products.filter(p => ids.includes(p.id))

import { Heart, ShoppingBag, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { formatPrice, Product } from '../data/catalog'
import { useStore } from '../context/StoreContext'

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore()
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)
  return <motion.article className="product-card group" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
    <div className="relative overflow-hidden bg-[#f5efed]">
      <Link to={`/product/${product.slug}`}><img className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.04]" src={product.image} alt={product.name} /></Link>
      <div className="absolute left-3 top-3 flex flex-col gap-1">{product.isNew && <span className="badge">NEW</span>}{product.isBest && <span className="badge bg-[#492c35] text-white">BESTSELLER</span>}</div>
      <button className={`absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 ${wishlist.includes(product.id) ? 'text-[#a66b72]' : ''}`} onClick={() => toggleWishlist(product.id)} aria-label="Toggle wishlist"><Heart className="size-4" fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} /></button>
      <button className="absolute bottom-0 left-0 flex w-full translate-y-full items-center justify-center gap-2 bg-[#492c35] py-3 text-xs font-semibold tracking-widest text-white transition group-hover:translate-y-0 max-md:translate-y-0" onClick={() => addToCart(product)}><ShoppingBag className="size-4"/>ADD TO BAG</button>
    </div>
    <div className="pt-4">
      <p className="text-[10px] font-semibold tracking-[.18em] text-[#777070]">{product.brand.toUpperCase()}</p>
      <Link to={`/product/${product.slug}`} className="mt-1 block min-h-12 font-medium leading-6">{product.name}</Link>
      <div className="mt-1 flex items-center gap-1 text-xs"><Star className="size-3 fill-[#a66b72] text-[#a66b72]"/>{product.rating.toFixed(1)} <span className="text-[#9c9492]">({product.reviews})</span></div>
      <div className="mt-2 flex flex-wrap items-center gap-2"><b>{formatPrice(product.price)}</b><s className="text-xs text-[#9c9492]">{formatPrice(product.originalPrice)}</s><span className="text-xs font-semibold text-[#a66b72]">{discount}% OFF</span></div>
    </div>
  </motion.article>
}

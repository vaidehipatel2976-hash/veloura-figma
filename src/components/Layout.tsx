import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, User, X, Camera, MessageCircle, Play, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { categoryDetails, navCategories } from '../data/catalog'
import { useStore } from '../context/StoreContext'

export default function Layout() {
  const { cart, wishlist, toast } = useStore()
  const [mobile, setMobile] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`) }
  return <div className="min-h-screen bg-[#fffdfc] text-[#252020]">
    <div className="announcement"><span>COMPLIMENTARY SHIPPING ABOVE ₹999</span><span>EXCLUSIVE BEAUTY OFFERS</span><span>NEWNESS, JUST LANDED</span></div>
    <header className="sticky top-0 z-40 border-b border-[#eadfdd] bg-[#fffdfc]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center gap-5 px-4 lg:px-8">
        <button className="icon-btn lg:hidden" onClick={() => setMobile(true)} aria-label="Open menu"><Menu /></button>
        <Link to="/" className="brand">VELOURA<span>BEAUTY CURATED</span></Link>
        <form onSubmit={submit} className="relative ml-auto hidden max-w-xl flex-1 md:block">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#777070]" />
          <input value={query} onChange={e => setQuery(e.target.value)} className="search-input" placeholder="Search lipstick, serum, brands…" aria-label="Search products" />
        </form>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Link className="icon-btn hidden sm:grid" to="/profile" aria-label="Account"><User /></Link>
          <Link className="icon-btn relative" to="/wishlist" aria-label="Wishlist"><Heart /><Count n={wishlist.length} /></Link>
          <Link className="icon-btn relative" to="/cart" aria-label="Shopping bag"><ShoppingBag /><Count n={cart.reduce((a, x) => a + x.quantity, 0)} /></Link>
        </div>
      </div>
      <nav className="nav-scroll mx-auto hidden max-w-[1440px] items-center justify-center border-t border-[#f1e9e7] px-6 lg:flex">
        {navCategories.map(([name, url]) => <div className="group relative" key={url}>
          <NavLink to={url} className={({ isActive }) => `nav-link ${isActive ? 'text-[#a66b72]' : ''}`}>{name}{['Lips','Face','Eyes','Skincare'].includes(name) && <ChevronDown className="size-3" />}</NavLink>
          {categoryDetails[url.slice(1)] && <div className="mega-menu">
            <div><p className="eyebrow mb-5">SHOP {name.toUpperCase()}</p><div className="grid grid-cols-2 gap-x-12 gap-y-3">
              {categoryDetails[url.slice(1)].subs.slice(0, 10).map(s => <Link to={`${url}?type=${encodeURIComponent(s)}`} key={s}>{s}</Link>)}
            </div></div>
            <img src={categoryDetails[url.slice(1)].image} alt="" />
          </div>}
        </div>)}
      </nav>
      <form onSubmit={submit} className="relative mx-4 mb-3 md:hidden"><Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2" /><input value={query} onChange={e => setQuery(e.target.value)} className="search-input" placeholder="Search beauty" /></form>
    </header>
    <AnimatePresence>{mobile && <motion.div className="fixed inset-0 z-50 bg-white p-6 lg:hidden" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}>
      <div className="flex items-center justify-between"><span className="brand">VELOURA</span><button className="icon-btn" onClick={() => setMobile(false)}><X /></button></div>
      <div className="mt-10 grid grid-cols-2 gap-2">{navCategories.map(([name,url]) => <Link onClick={() => setMobile(false)} className="border-b border-[#eadfdd] py-4" to={url} key={url}>{name}</Link>)}</div>
      <div className="mt-8 flex gap-3"><Link onClick={() => setMobile(false)} className="btn-dark flex-1" to="/login">Sign in</Link><Link onClick={() => setMobile(false)} className="btn-light flex-1" to="/brands">Explore brands</Link></div>
    </motion.div>}</AnimatePresence>
    <main><Outlet /></main>
    <Footer />
    <nav className="mobile-bottom lg:hidden">
      <Link to="/"><span>⌂</span>Home</Link><Link to="/category/all"><span>◫</span>Categories</Link><Link to="/wishlist"><Heart />Wishlist</Link><Link to="/cart"><ShoppingBag />Bag</Link>
    </nav>
    <AnimatePresence>{toast && <motion.div className="toast" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>{toast}</motion.div>}</AnimatePresence>
  </div>
}
function Count({ n }: { n: number }) { return n ? <span className="count">{n}</span> : null }
function Footer() {
  return <footer className="mt-20 bg-[#2e1d23] px-5 pb-28 pt-16 text-[#f7edeb] lg:pb-10">
    <div className="mx-auto grid max-w-[1320px] gap-12 md:grid-cols-2 lg:grid-cols-4">
      <div><p className="font-serif text-3xl tracking-[.14em]">VELOURA</p><p className="mt-5 max-w-xs text-sm leading-7 text-[#d4c7c5]">A considered world of beauty, bringing exceptional formulas and modern rituals into your everyday.</p><div className="mt-5 flex gap-3"><Camera/><MessageCircle/><Play/></div></div>
      <FooterLinks title="Discover" links={[['About us','/about'],['All brands','/brands'],['Offers','/offers'],['New arrivals','/new-arrivals'],['Contact','/contact']]} />
      <FooterLinks title="Client care" links={[['FAQs','/faq'],['Shipping policy','/shipping-policy'],['Returns','/return-policy'],['Track order','/track-order'],['Privacy','/privacy-policy'],['Terms','/terms']]} />
      <div><p className="eyebrow text-[#f7edeb]">THE BEAUTY LETTER</p><p className="mt-4 text-sm text-[#d4c7c5]">Rituals, launches and private offers, delivered beautifully.</p><form className="mt-5 flex" onSubmit={e => { e.preventDefault(); alert('Welcome to The Beauty Letter.') }}><input required type="email" className="min-w-0 flex-1 border border-[#68545a] bg-transparent px-4 py-3 text-sm" placeholder="Email address"/><button className="bg-[#f7edeb] px-4 text-[#2e1d23]">Join</button></form><p className="mt-7 text-xs tracking-widest text-[#ad9da0]">VISA · MASTERCARD · UPI · RUPAY</p></div>
    </div><div className="mx-auto mt-14 max-w-[1320px] border-t border-[#5a454b] pt-6 text-xs text-[#ad9da0]">© 2025 Veloura Beauty. An independent demo storefront.</div>
  </footer>
}
function FooterLinks({ title, links }: { title: string; links: [string,string][] }) { return <div><p className="eyebrow text-[#f7edeb]">{title}</p><div className="mt-4 grid gap-3 text-sm text-[#d4c7c5]">{links.map(([n,u]) => <Link key={u} to={u}>{n}</Link>)}</div></div> }

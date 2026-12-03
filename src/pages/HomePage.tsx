import { useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { brands, categoryDetails, products } from '../data/catalog'

const slides = [
  { kicker: 'THE NEW BEAUTY EDIT', title: 'Your beauty.\nYour rules.', text: 'Discover expressive colour, intelligent skincare and rituals that feel entirely your own.' },
  { kicker: 'THE GLOW ISSUE', title: 'A softer kind\nof radiance.', text: 'Build your glow with weightless textures and skin-loving formulas.' },
  { kicker: 'CURATED FOR YOU', title: 'Modern icons,\nfuture classics.', text: 'Meet the pieces earning a permanent place on beauty shelves.' },
]
const concerns = ['Hydration','Acne & Blemishes','Brightening','Anti-Ageing','Lip Care','Eye Care','Sun Protection','Hair Repair']
const collections = ['Everyday Essentials','Party Glam','Minimal Makeup','Bridal Beauty','Luxury Beauty','Travel Essentials']
export default function HomePage() {
  const [slide, setSlide] = useState(0)
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  return <>
    <section className="hero">
      <img src="/images/beauty-campaign.jpg" alt="Veloura beauty campaign" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#2b1b22]/90 via-[#3c252b]/35 to-transparent" />
      <motion.div key={slide} className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
        <p className="eyebrow text-[#e8c8c5]">{slides[slide].kicker}</p><h1>{slides[slide].title}</h1><p>{slides[slide].text}</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link className="btn-cream" to="/new-arrivals">Shop now <ArrowRight/></Link><Link className="btn-ghost" to="/brands">Explore collection</Link></div>
      </motion.div>
      <div className="absolute bottom-6 right-6 flex items-center gap-2"><button onClick={() => setSlide((slide + 2) % 3)} className="hero-arrow"><ChevronLeft/></button>{slides.map((_,i) => <button key={i} onClick={() => setSlide(i)} className={`h-1 transition-all ${slide===i ? 'w-9 bg-white' : 'w-4 bg-white/40'}`} aria-label={`Slide ${i+1}`}/>)}<button onClick={() => setSlide((slide + 1) % 3)} className="hero-arrow"><ChevronRight/></button></div>
    </section>
    <Section title="Shop by category" eyebrow="FIND YOUR RITUAL" intro="A considered edit for every expression and every day.">
      <div className="category-grid">{Object.entries(categoryDetails).slice(0,10).map(([slug,c]) => <Link className="category-card group" to={`/${slug}`} key={slug}><img src={c.image} alt={c.title}/><div><h3>{c.title}</h3><span>Explore <ArrowRight/></span></div></Link>)}</div>
    </Section>
    <Section title="Trending now" eyebrow="THE BEAUTY LIST" action={['Shop all','/category/all']}><div className="product-grid">{products.slice(0,4).map(p => <ProductCard key={p.id} product={p}/>)}</div></Section>
    <section className="bg-[#f7edeb] py-16 lg:py-24"><div className="section-wrap"><Title title="Shop by concern" eyebrow="CARE, CONSIDERED" intro="Targeted formulas, curated around what your skin and hair need most."/><div className="concern-grid">{concerns.map((c,i) => <Link to={`/search?q=${encodeURIComponent(c)}`} className="concern-card" key={c}><span>0{i+1}</span><h3>{c}</h3><ArrowRight/></Link>)}</div></div></section>
    <Section title="The bestsellers" eyebrow="BEAUTY, BELOVED"><div className="product-grid">{products.filter(p => p.isBest).slice(0,4).map(p => <ProductCard key={p.id} product={p}/>)}</div></Section>
    <section className="brand-section"><Title title="Exceptional names, all in one place" eyebrow="THE BRAND HALL"/><div className="brand-grid">{brands.map((b,i) => <Link to={`/brands/${b.toLowerCase().replace(/\s/g,'-')}`} key={b}><span>0{i+1}</span>{b}</Link>)}</div></section>
    <Section title="New to Veloura" eyebrow="JUST LANDED" action={['View new arrivals','/new-arrivals']}><div className="product-grid">{products.filter(p => p.isNew).slice(0,4).map(p => <ProductCard key={p.id} product={p}/>)}</div></Section>
    <section className="section-wrap py-16 lg:py-24"><Title title="Beauty, with benefits" eyebrow="THE OFFER EDIT"/><div className="deals-grid">{['Up to 30% off','Buy 2, get 1','Beauty combinations','Limited editions'].map((x,i) => <Link to="/offers" className={`deal deal-${i}`} key={x}><p>EXCLUSIVE OFFER</p><h3>{x}</h3><span>Discover now <ArrowRight/></span></Link>)}</div></section>
    <Section title="Curated collections" eyebrow="BEAUTY FOR EVERY MOOD"><div className="collection-grid">{collections.map((c,i) => <Link to={`/search?q=${encodeURIComponent(c)}`} className="collection-card" key={c}><img src={products[(i+2)%products.length].image} alt=""/><div><span>THE EDIT 0{i+1}</span><h3>{c}</h3></div></Link>)}</div></Section>
    <section className="bg-[#f7edeb] py-16 lg:py-24"><div className="section-wrap"><Title title="The art of gifting" eyebrow="BEAUTIFULLY CHOSEN" intro="Considered sets, wrapped in delight for the people you cherish."/><div className="product-grid">{products.filter(p => p.category === 'gift-sets').concat(products.slice(0,3)).map(p => <ProductCard key={p.id} product={p}/>)}</div></div></section>
    <section className="reviews-section"><Quote/><p className="eyebrow">CLIENT NOTES</p><blockquote>“Veloura makes discovering beauty feel personal again. The curation is thoughtful, the details are exquisite, and every delivery feels like a gift.”</blockquote><div className="flex justify-center gap-1 text-[#c98f96]">{[1,2,3,4,5].map(i => <Star key={i} fill="currentColor"/>)}</div><p className="mt-4 text-sm">RHEA M. · MUMBAI</p></section>
    <section className="newsletter"><div><p className="eyebrow">PRIVATE ACCESS</p><h2>The beauty letter</h2><p>New launches, modern rituals and offers worth knowing.</p></div><form onSubmit={e => { e.preventDefault(); setJoined(true) }}><input value={email} onChange={e => setEmail(e.target.value)} type="email" required placeholder="Enter your email address"/><button>{joined ? 'You’re on the list' : 'Join the list'}</button></form></section>
  </>
}
function Section({ title, eyebrow, intro, action, children }: { title:string; eyebrow:string; intro?:string; action?:[string,string]; children:React.ReactNode }) { return <section className="section-wrap py-16 lg:py-24"><div className="flex items-end justify-between gap-4"><Title title={title} eyebrow={eyebrow} intro={intro}/>{action && <Link className="text-link hidden sm:flex" to={action[1]}>{action[0]} <ArrowRight/></Link>}</div><div className="mt-10">{children}</div></section> }
function Title({ title, eyebrow, intro }: { title:string; eyebrow:string; intro?:string }) { return <div><p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title}</h2>{intro && <p className="mt-3 max-w-xl text-[#777070]">{intro}</p>}</div> }

import { useMemo, useState } from 'react'
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { brands, categoryDetails, products } from '../data/catalog'

export default function CatalogPage({ mode }: { mode?: 'new'|'best'|'offers' }) {
  const { slug = 'all' } = useParams(); const loc = useLocation(); const [params] = useSearchParams()
  const routeSlug = loc.pathname.slice(1); const activeSlug = categoryDetails[routeSlug] ? routeSlug : slug
  const category = categoryDetails[activeSlug]
  const [sort, setSort] = useState('recommended'); const [brand, setBrand] = useState(''); const [maxPrice, setMaxPrice] = useState(5000); const [minRating, setMinRating] = useState(0); const [showFilters, setShowFilters] = useState(false); const [visible, setVisible] = useState(8)
  const selectedType = params.get('type')
  const list = useMemo(() => {
    let a = products.filter(p => (activeSlug === 'all' || !category || p.category === activeSlug) && (!brand || p.brand === brand) && p.price <= maxPrice && p.rating >= minRating && (!selectedType || p.subcategory === selectedType))
    if (mode === 'new') a = products.filter(p => p.isNew); if (mode === 'best') a = products.filter(p => p.isBest); if (mode === 'offers') a = products.filter(p => p.originalPrice - p.price >= 300)
    return [...a].sort((x,y) => sort==='low' ? x.price-y.price : sort==='high' ? y.price-x.price : sort==='rating' ? y.rating-x.rating : sort==='discount' ? (y.originalPrice-y.price)-(x.originalPrice-x.price) : y.reviews-x.reviews)
  }, [activeSlug, brand, maxPrice, minRating, mode, sort, selectedType, category])
  const title = mode === 'new' ? 'New arrivals' : mode === 'best' ? 'Best sellers' : mode === 'offers' ? 'Beauty offers' : category?.title || 'All beauty'
  return <div className="pb-20">
    <div className="catalog-hero"><div><div className="breadcrumbs"><Link to="/">Home</Link><ChevronRight/>{title}</div><p className="eyebrow">THE VELOURA EDIT</p><h1>{title}</h1><p>{category?.description || 'Discover our complete curation of exceptional beauty.'}</p></div>{category && <img src={category.image} alt=""/>}</div>
    {category && <div className="subnav">{category.subs.map(s => <Link key={s} to={`?type=${encodeURIComponent(s)}`}>{s}</Link>)}</div>}
    <div className="section-wrap mt-10">
      <div className="mb-7 flex items-center justify-between border-b border-[#eadfdd] pb-5"><p className="text-sm text-[#777070]">{list.length} BEAUTY FINDS</p><div className="flex gap-2"><button className="filter-mobile" onClick={() => setShowFilters(true)}><SlidersHorizontal/> Filters</button><select className="select" value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="recommended">Recommended</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="rating">Customer ratings</option><option value="discount">Discount</option></select></div></div>
      <div className="flex gap-10"><aside className={`filters ${showFilters ? 'filters-open' : ''}`}><div className="mb-4 flex items-center justify-between lg:hidden"><b>FILTERS</b><button onClick={() => setShowFilters(false)}><X/></button></div><Filter title="Brand"><select value={brand} onChange={e => setBrand(e.target.value)}><option value="">All brands</option>{brands.map(b => <option key={b}>{b}</option>)}</select></Filter><Filter title={`Price up to ₹${maxPrice}`}><input className="w-full accent-[#492c35]" type="range" min="500" max="5000" step="500" value={maxPrice} onChange={e => setMaxPrice(+e.target.value)}/></Filter><Filter title="Rating"><div className="grid gap-2">{[4.5,4,3.5].map(r => <label key={r}><input type="radio" name="rating" checked={minRating===r} onChange={() => setMinRating(r)}/> {r}+ stars</label>)}</div></Filter><Filter title="Availability"><label><input type="checkbox" defaultChecked/> In stock</label></Filter><button className="btn-dark mt-4 w-full" onClick={() => {setBrand('');setMaxPrice(5000);setMinRating(0)}}>Clear filters</button></aside>
        <div className="min-w-0 flex-1">{list.length ? <><div className="product-grid">{list.slice(0,visible).map(p => <ProductCard key={p.id} product={p}/>)}</div>{visible < list.length && <button className="btn-light mx-auto mt-12" onClick={() => setVisible(v => v+4)}>Load more</button>}</> : <div className="empty"><h2>No matches, just yet</h2><p>Try clearing a filter to see more of our edit.</p></div>}</div></div>
    </div>
  </div>
}
function Filter({ title, children }: { title:string; children:React.ReactNode }) { return <div className="filter"><h3>{title}</h3>{children}</div> }

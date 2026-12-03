export type Product = {
  id: number; slug: string; name: string; brand: string; category: string; subcategory: string;
  price: number; originalPrice: number; rating: number; reviews: number; image: string;
  images: string[]; shades: string[]; sizes: string[]; concerns: string[]; isNew?: boolean; isBest?: boolean;
  description: string;
}

const imgs = {
  lipstick: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85',
  serum: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85',
  blush: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85',
  perfume: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85',
  cream: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85',
  mascara: 'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=900&q=85',
  nail: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85',
  hair: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=85',
  palette: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=85',
  tools: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=900&q=85',
  body: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=85',
  gift: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=85',
}

const p = (id: number, name: string, brand: string, category: string, subcategory: string, price: number, originalPrice: number, image: string, extras: Partial<Product> = {}): Product => ({
  id, slug: name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
  name, brand, category, subcategory, price, originalPrice, rating: 4.4 + (id % 5) / 10, reviews: 83 + id * 17,
  image, images: [image, image, image], shades: ['Rosewood', 'Nude Blush', 'Berry'], sizes: ['Full Size', 'Mini'],
  concerns: ['Hydration', 'Brightening'], description: 'A sensorial, high-performance beauty essential created to elevate your everyday ritual with lasting comfort and effortless results.',
  ...extras,
})

export const products: Product[] = [
  p(1, 'Velvet Veil Lip Colour', 'Maison Élan', 'lips', 'Lipsticks', 1299, 1699, imgs.lipstick, { isBest: true }),
  p(2, 'Dewdrop Barrier Serum', 'Auré', 'skincare', 'Serums', 1890, 2290, imgs.serum, { isNew: true, concerns: ['Hydration', 'Acne & Blemishes'] }),
  p(3, 'Petal Cloud Soft Blush', 'Nara Beauty', 'face', 'Blush', 999, 1299, imgs.blush, { isBest: true }),
  p(4, 'Nocturne Eau de Parfum', 'Atelier No. 7', 'fragrance', 'Perfume', 3499, 4199, imgs.perfume, { isNew: true }),
  p(5, 'Moonmilk Recovery Cream', 'Serein', 'skincare', 'Moisturisers', 1599, 1999, imgs.cream, { isBest: true, concerns: ['Anti-Ageing', 'Hydration'] }),
  p(6, 'Lash Architecture Mascara', 'Maison Élan', 'eyes', 'Mascara', 1199, 1499, imgs.mascara),
  p(7, 'Glass Petal Nail Lacquer', 'Nara Beauty', 'nails', 'Nail Polish', 599, 799, imgs.nail, { isNew: true }),
  p(8, 'Silk Repair Hair Elixir', 'Auré', 'haircare', 'Hair Oil', 1399, 1699, imgs.hair, { concerns: ['Hair Repair'] }),
  p(9, 'Afterglow Eye Palette', 'Vela', 'eyes', 'Eyeshadow', 1999, 2499, imgs.palette, { isBest: true }),
  p(10, 'The Essential Brush Edit', 'Studio Muse', 'tools', 'Makeup Brushes', 2299, 2999, imgs.tools),
  p(11, 'Quiet Bloom Body Ritual', 'Serein', 'bath-body', 'Body Care', 1499, 1899, imgs.body, { isNew: true }),
  p(12, 'Celebration Beauty Casket', 'Maison Élan', 'gift-sets', 'Luxury Gift Boxes', 3999, 4999, imgs.gift, { isBest: true }),
  p(13, 'Barely There Skin Tint', 'Vela', 'face', 'Foundation', 1499, 1799, imgs.cream, { isNew: true }),
  p(14, 'Plump & Glaze Lip Oil', 'Nara Beauty', 'lips', 'Lip Oils', 899, 1099, imgs.lipstick),
  p(15, 'Sculpt & Glow Face Palette', 'Studio Muse', 'face', 'Face Palette', 1799, 2299, imgs.palette),
  p(16, 'Midnight Precision Kajal', 'Auré', 'eyes', 'Kajal', 649, 799, imgs.mascara),
]

export const navCategories = [
  ['New Arrivals', '/new-arrivals'], ['Lips', '/lips'], ['Face', '/face'], ['Eyes', '/eyes'], ['Nails', '/nails'],
  ['Makeup Tools', '/tools'], ['Gift Sets', '/gift-sets'], ['Skincare', '/skincare'], ['Haircare', '/haircare'],
  ['Fragrance', '/fragrance'], ['Bath & Body', '/bath-body'], ['Brands', '/brands'], ['Offers', '/offers'],
] as const

export const categoryDetails: Record<string, { title: string; description: string; subs: string[]; image: string }> = {
  lips: { title: 'Lips', description: 'Colour, care and confidence for every mood.', subs: ['Lipsticks','Liquid Lipsticks','Lip Gloss','Lip Tints','Lip Balms','Lip Liners','Lip Oils','Lip Plumpers','Lip Masks','Lip Care Kits'], image: imgs.lipstick },
  face: { title: 'Face', description: 'Create your canvas, from sheer radiance to polished perfection.', subs: ['Foundation','Concealer','Primer','Compact Powder','Loose Powder','Blush','Highlighter','Bronzer','Contour','Setting Spray','BB & CC Cream','Face Palette'], image: imgs.blush },
  eyes: { title: 'Eyes', description: 'Define, dramatise and express with gaze-enhancing essentials.', subs: ['Mascara','Eyeliner','Kajal','Eyeshadow','Eyebrow Pencils','Brow Gel','False Eyelashes','Eye Primer','Eye Makeup Remover','Eye Care'], image: imgs.palette },
  nails: { title: 'Nails', description: 'Polished colour and care, right at your fingertips.', subs: ['Nail Polish','Gel Nail Polish','Nail Art','Nail Extensions','Nail Care','Nail Polish Remover','Nail Kits','Nail Accessories'], image: imgs.nail },
  tools: { title: 'Tools & Accessories', description: 'Professional tools for a ritual that feels effortless.', subs: ['Makeup Brushes','Makeup Sponges','Beauty Blenders','Eyelash Curlers','Makeup Mirrors','Makeup Organizers','Makeup Bags','Facial Rollers','Gua Sha','Beauty Devices'], image: imgs.tools },
  'gift-sets': { title: 'Gift Sets', description: 'Beautifully curated gestures for every celebration.', subs: ['Makeup Gift Sets','Skincare Gift Sets','Lip Gift Sets','Mini Beauty Kits','Luxury Gift Boxes','Birthday Gifts','Festive Collections','Travel Kits'], image: imgs.gift },
  skincare: { title: 'Skincare', description: 'Intelligent formulas for your healthiest-looking skin.', subs: ['Cleansers','Serums','Moisturisers','Masks','Sunscreen'], image: imgs.serum },
  haircare: { title: 'Haircare', description: 'Ritual-led care for stronger, softer, luminous hair.', subs: ['Shampoo','Conditioner','Hair Oil','Masks','Styling'], image: imgs.hair },
  fragrance: { title: 'Fragrance', description: 'Find the scent that becomes your signature.', subs: ['Perfume','Mists','Luxury Fragrance','Home Fragrance'], image: imgs.perfume },
  'bath-body': { title: 'Bath & Body', description: 'Turn the everyday into an indulgent ritual.', subs: ['Body Wash','Body Lotion','Scrubs','Hand Care'], image: imgs.body },
  wellness: { title: 'Wellness', description: 'Feel-good essentials for beauty from within.', subs: ['Supplements','Aromatherapy','Sleep'], image: imgs.serum },
}

export const brands = ['Maison Élan', 'Auré', 'Nara Beauty', 'Atelier No. 7', 'Serein', 'Vela', 'Studio Muse', 'Lune Labs']
export const formatPrice = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

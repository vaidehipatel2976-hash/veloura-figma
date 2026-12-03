import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { StoreProvider } from './context/StoreContext'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import ProductPage from './pages/ProductPage'
import { CartPage, CheckoutPage, SearchPage, WishlistPage } from './pages/CommercePages'
import { AuthPage, ProfilePage } from './pages/AuthPages'
import { BrandPage, BrandsPage, ContentPage, NotFound, OrderConfirmation, TrackOrder } from './pages/MiscPages'

const categories = ['lips','face','eyes','nails','tools','gift-sets','skincare','haircare','fragrance','bath-body','wellness']
export default function App() {
  return <BrowserRouter><StoreProvider><Routes><Route element={<Layout/>}>
    <Route index element={<HomePage/>}/>
    <Route path="new-arrivals" element={<CatalogPage mode="new"/>}/><Route path="best-sellers" element={<CatalogPage mode="best"/>}/><Route path="offers" element={<CatalogPage mode="offers"/>}/>
    {categories.map(c=><Route path={c} element={<CatalogPage/>} key={c}/>)}
    <Route path="category/:slug" element={<CatalogPage/>}/><Route path="product/:slug" element={<ProductPage/>}/>
    <Route path="brands" element={<BrandsPage/>}/><Route path="brands/:slug" element={<BrandPage/>}/>
    <Route path="search" element={<SearchPage/>}/><Route path="cart" element={<CartPage/>}/><Route path="wishlist" element={<WishlistPage/>}/>
    <Route path="login" element={<AuthPage type="login"/>}/><Route path="register" element={<AuthPage type="register"/>}/><Route path="forgot-password" element={<AuthPage type="forgot"/>}/><Route path="profile" element={<ProfilePage/>}/>
    <Route path="checkout" element={<CheckoutPage/>}/><Route path="order-confirmation/:orderId" element={<OrderConfirmation/>}/><Route path="track-order" element={<TrackOrder/>}/>
    <Route path="about" element={<ContentPage type="about"/>}/><Route path="contact" element={<ContentPage type="contact"/>}/><Route path="faq" element={<ContentPage type="faq"/>}/><Route path="privacy-policy" element={<ContentPage type="privacy"/>}/><Route path="terms" element={<ContentPage type="terms"/>}/><Route path="shipping-policy" element={<ContentPage type="shipping"/>}/><Route path="return-policy" element={<ContentPage type="returns"/>}/>
    <Route path="404" element={<NotFound/>}/><Route path="*" element={<Navigate to="/404" replace/>}/>
  </Route></Routes></StoreProvider></BrowserRouter>
}

import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { LoadingSpinner } from './components/ui/LoadingSpinner';

// Scroll Restoration Helper
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Lazy Loaded Pages
const Home = React.lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const Products = React.lazy(() => import('./pages/Products').then((m) => ({ default: m.Products })));
const ProductDetail = React.lazy(() => import('./pages/ProductDetail').then((m) => ({ default: m.ProductDetail })));
const Category = React.lazy(() => import('./pages/Category').then((m) => ({ default: m.Category })));
const Search = React.lazy(() => import('./pages/Search').then((m) => ({ default: m.Search })));
const Wishlist = React.lazy(() => import('./pages/Wishlist').then((m) => ({ default: m.Wishlist })));
const Cart = React.lazy(() => import('./pages/Cart').then((m) => ({ default: m.Cart })));
const About = React.lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const NotFound = React.lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col bg-zinc-50/30 selection:bg-brand-500 selection:text-white">
              {/* Header bar */}
              <Header />

              {/* Main Content Area */}
              <main className="flex-grow pt-6">
                <Suspense
                  fallback={
                    <div className="min-h-[50vh] flex items-center justify-center">
                      <LoadingSpinner size="lg" />
                    </div>
                  }
                >
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/:id" element={<ProductDetail />} />
                    <Route path="/category/:category" element={<Category />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/404" element={<NotFound />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </main>

              {/* Footer bar */}
              <Footer />
            </div>
          </Router>
        </WishlistProvider>
      </CartProvider>
    </ToastProvider>
  );
}

export default App;

import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Compass, ShoppingBag } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductGrid } from '../components/product/ProductGrid';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const Home: React.FC = () => {
  useDocumentTitle('NOVA — Modern Product Marketplace');
  const navigate = useNavigate();

  // Get 8 featured products
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  return (
    <div className="space-y-16 md:space-y-24 pb-16 animate-page-enter" style={{ animation: 'page-enter-active 0.3s ease-out forwards' }}>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-zinc-100 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-50 border border-zinc-100 rounded-full text-xs font-semibold text-zinc-600">
              <Sparkles className="w-3.5 h-3.5 text-zinc-900" />
              New Collection Available
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-950 tracking-tight leading-tight">
              Discover products designed for <span className="text-brand-600">modern living</span>.
            </h1>
            <p className="text-zinc-600 text-base md:text-lg leading-relaxed max-w-lg">
              Curated essentials, thoughtful design, and everyday technology — all in one place. Crafted for high performance and minimal style.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => navigate('/products')}
                className="px-6 py-3 bg-zinc-950 text-white font-medium rounded-lg hover:bg-zinc-800 transition-colors flex items-center gap-2 shadow-md cursor-pointer"
              >
                Shop Collection
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#categories-section"
                className="px-6 py-3 bg-white text-zinc-700 font-medium rounded-lg border border-zinc-200 hover:bg-zinc-50 hover:text-zinc-950 transition-colors cursor-pointer"
              >
                Explore Categories
              </a>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden aspect-4/3 shadow-xl bg-zinc-50 border border-zinc-100">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&auto=format&fit=crop&q=80"
                alt="NOVA Product Showcase"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Value Props Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 text-center">
          <div className="space-y-3 flex flex-col items-center">
            <div className="p-3.5 bg-brand-50 rounded-xl text-brand-600">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-900">Curated Quality</h3>
            <p className="text-zinc-500 text-xs md:text-sm max-w-xs leading-relaxed">
              We source and build items that combine modern styling, durable materials, and function.
            </p>
          </div>
          <div className="space-y-3 flex flex-col items-center">
            <div className="p-3.5 bg-brand-50 rounded-xl text-brand-600">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-900">Lifetime Support</h3>
            <p className="text-zinc-500 text-xs md:text-sm max-w-xs leading-relaxed">
              Every NOVA product is covered by our robust warranties and friendly customer assistance.
            </p>
          </div>
          <div className="space-y-3 flex flex-col items-center">
            <div className="p-3.5 bg-brand-50 rounded-xl text-brand-600">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-900">Seamless Delivery</h3>
            <p className="text-zinc-500 text-xs md:text-sm max-w-xs leading-relaxed">
              Enjoy free carbon-neutral shipping on orders over $100 and no-hassle 30-day returns.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Featured Categories */}
      <section id="categories-section" className="max-w-7xl mx-auto px-4 md:px-8 space-y-8 scroll-mt-24">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 tracking-tight">Shop by Category</h2>
          <p className="text-zinc-500 text-sm max-w-md mx-auto">
            Find items matching your lifestyle, workspace, wardrobe, and fitness habits.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.name}
              to={`/category/${category.name.toLowerCase()}`}
              className="group relative overflow-hidden rounded-2xl aspect-16/10 border border-zinc-100 shadow-xs cursor-pointer block"
            >
              {/* Image background */}
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/45 group-hover:bg-black/50 transition-colors" />

              {/* Text overlays */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-left text-white">
                <h3 className="text-lg font-bold font-heading">{category.name}</h3>
                <p className="text-zinc-200 text-xs mt-1 leading-relaxed max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Trending Products */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="text-left space-y-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 tracking-tight">Trending Items</h2>
            <p className="text-zinc-500 text-sm">
              Discover the most popular products in our community this season.
            </p>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800 transition-colors py-1 cursor-pointer"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <ProductGrid products={featuredProducts} />
      </section>

      {/* 5. Promotional Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="relative rounded-3xl bg-zinc-950 text-white overflow-hidden py-16 md:py-24 px-6 md:px-12 flex flex-col items-center text-center space-y-6">
          {/* Subtle design background details */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          
          <span className="text-xs font-bold text-brand-400 uppercase tracking-widest bg-zinc-900 border border-zinc-800 px-3.5 py-1.5 rounded-full">
            Limited Edition
          </span>
          
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight max-w-2xl font-heading leading-tight">
            New season. Better essentials.
          </h2>
          
          <p className="text-zinc-400 text-sm md:text-base max-w-md leading-relaxed">
            Upgrade your daily rituals with our newly launched capsule collections. Simple forms, uncompromising performance.
          </p>

          <button
            onClick={() => navigate('/products')}
            className="px-6 py-3 bg-white text-zinc-950 font-bold rounded-lg hover:bg-zinc-200 transition-colors shadow-lg cursor-pointer"
          >
            Explore Collection
          </button>
        </div>
      </section>
    </div>
  );
};

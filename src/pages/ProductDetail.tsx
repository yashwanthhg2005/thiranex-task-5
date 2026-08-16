import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Truck, RotateCcw, ShieldAlert, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { RatingStars } from '../components/product/RatingStars';
import { QuantitySelector } from '../components/cart/QuantitySelector';
import { ProductCard } from '../components/product/ProductCard';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/ui/EmptyState';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Find current product
  const product = useMemo(() => {
    return PRODUCTS.find((p) => p.id === id);
  }, [id]);

  useDocumentTitle(product ? `${product.name} — NOVA` : 'Product Not Found — NOVA');

  // Image Gallery State
  const [activeImage, setActiveImage] = useState('');
  // Product Selections
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  // Active Tab
  const [activeTab, setActiveTab] = useState<'features' | 'specs' | 'shipping'>('features');

  // Reset states when product changes (e.g. from related clicks)
  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setSelectedColor(product.colors[0] || '');
      setSelectedSize(product.sizes ? product.sizes[0] : '');
      setQuantity(1);
    }
  }, [product]);

  // Compute discounts
  const discount = useMemo(() => {
    if (!product) return 0;
    return product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;
  }, [product]);

  // Related products (from same category, excluding current product)
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 text-left">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Product Not Found' }]} />
        <EmptyState
          icon={ShieldAlert}
          title="Product Not Found"
          description="We couldn't find the product you are looking for. It may have been discontinued or moved."
          actionText="Back to Shop"
          actionPath="/products"
        />
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize || undefined);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize || undefined);
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16 space-y-10 text-left animate-page-enter" style={{ animation: 'page-enter-active 0.3s ease-out forwards' }}>
      {/* Breadcrumb pathing */}
      <Breadcrumbs
        items={[
          { label: 'Home', path: '/' },
          { label: 'Shop', path: '/products' },
          { label: product.category, path: `/category/${product.category.toLowerCase()}` },
          { label: product.name },
        ]}
      />

      {/* Main product configuration layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Image Pickers & Showcase */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-square bg-zinc-50 border border-zinc-100 rounded-2xl overflow-hidden shadow-xs relative">
            {discount > 0 && (
              <span className="absolute top-4 left-4 z-10 inline-flex items-center px-3 py-1 rounded-md text-xs font-bold bg-brand-50 text-brand-600 border border-brand-100 shadow-xs">
                -{discount}% OFF
              </span>
            )}
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover object-center transition-all duration-300"
            />
          </div>

          {/* Thumbnails Row */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((imgUrl, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-20 h-20 bg-zinc-50 border rounded-xl overflow-hidden transition-all cursor-pointer ${
                    activeImage === imgUrl ? 'border-brand-650 ring-2 ring-brand-50 shadow-sm' : 'border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  <img src={imgUrl} alt={`${product.name} gallery ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Actions and settings */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <Link
              to={`/category/${product.category.toLowerCase()}`}
              className="text-xs font-bold text-brand-600 uppercase tracking-widest hover:text-brand-850 transition-colors"
            >
              {product.category}
            </Link>
            <h1 className="text-2xl md:text-3xl font-extrabold text-zinc-950 tracking-tight leading-tight font-heading">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-3 pt-1">
              <RatingStars rating={product.rating} reviewCount={product.reviewCount} showText={true} size={15} />
              <span className="text-zinc-200">|</span>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md">
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* Pricing area */}
          <div className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl flex items-baseline gap-3">
            <span className="text-2xl font-extrabold text-zinc-950">${product.price.toFixed(2)}</span>
            {discount > 0 && (
              <>
                <span className="text-sm text-zinc-400 line-through">${product.originalPrice.toFixed(2)}</span>
                <span className="text-xs font-bold text-brand-600 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-md ml-auto">
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              </>
            )}
          </div>

          <p className="text-sm text-zinc-650 leading-relaxed">{product.description}</p>

          {/* Color Selector */}
          <div className="space-y-3">
            <span className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
              Select Color: <span className="text-zinc-800 font-semibold">{selectedColor}</span>
            </span>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-3 py-1.5 border text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    selectedColor === color
                      ? 'border-zinc-900 bg-zinc-900 text-white shadow-xs'
                      : 'border-zinc-200 text-zinc-700 hover:border-zinc-400 hover:bg-zinc-50'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-3">
              <span className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                Select Size: <span className="text-zinc-800 font-semibold">{selectedSize}</span>
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1.5 border text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'border-zinc-900 bg-zinc-900 text-white shadow-xs'
                        : 'border-zinc-200 text-zinc-700 hover:border-zinc-400 hover:bg-zinc-50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity selector */}
          {product.inStock && (
            <div className="space-y-3">
              <span className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">Quantity</span>
              <QuantitySelector quantity={quantity} onChange={setQuantity} />
            </div>
          )}

          {/* Action buttons */}
          <div className="pt-4 border-t border-zinc-100 space-y-3">
            {product.inStock ? (
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs active:scale-98"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
                
                <button
                  onClick={handleBuyNow}
                  className="flex-1 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs active:scale-98"
                >
                  Buy It Now
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 border rounded-lg hover:bg-zinc-50 transition-all cursor-pointer flex items-center justify-center ${
                    isFavorited ? 'border-rose-100 text-rose-500 bg-rose-50/50 hover:bg-rose-50' : 'border-zinc-200 text-zinc-400 hover:text-zinc-650'
                  }`}
                  aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart className={`w-5 h-5 ${isFavorited ? 'fill-rose-500' : ''}`} />
                </button>
              </div>
            ) : (
              <div className="p-4 bg-zinc-100 text-zinc-500 rounded-lg text-center font-bold text-sm italic">
                Currently Out of Stock
              </div>
            )}
          </div>

          {/* Shipping & Return notes info */}
          <div className="pt-4 border-t border-zinc-100 grid grid-cols-2 gap-4 text-xs text-zinc-500">
            <div className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-zinc-800">Free delivery</p>
                <p>On orders above $100. Deliver within 3-5 days.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <RotateCcw className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-zinc-800">Easy Returns</p>
                <p>30 days return window. Prepaid label included.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Layout: Features, Specs, Shipping */}
      <section className="bg-white border border-zinc-100 rounded-2xl overflow-hidden shadow-2xs">
        <div className="flex border-b border-zinc-100 bg-zinc-50/50">
          <button
            onClick={() => setActiveTab('features')}
            className={`px-6 py-4 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'features' ? 'border-brand-600 text-brand-600 bg-white' : 'border-transparent text-zinc-500 hover:text-zinc-950'
            }`}
          >
            Product Features
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`px-6 py-4 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'specs' ? 'border-brand-600 text-brand-600 bg-white' : 'border-transparent text-zinc-500 hover:text-zinc-950'
            }`}
          >
            Specifications
          </button>
          <button
            onClick={() => setActiveTab('shipping')}
            className={`px-6 py-4 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'shipping' ? 'border-brand-600 text-brand-600 bg-white' : 'border-transparent text-zinc-500 hover:text-zinc-950'
            }`}
          >
            Shipping & Returns
          </button>
        </div>

        <div className="p-6 md:p-8">
          {activeTab === 'features' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-zinc-950">Key Benefits</h3>
              {product.features && product.features.length > 0 ? (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-600">
                      <Sparkles className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-zinc-500 text-sm">No special feature listings provided for this item.</p>
              )}
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-zinc-950 mb-3">Product Specifications</h3>
              <div className="max-w-2xl border border-zinc-100 rounded-xl overflow-hidden">
                <table className="w-full text-sm text-left border-collapse">
                  <tbody>
                    {product.specifications.map((spec, i) => (
                      <tr key={i} className="border-b border-zinc-100 last:border-b-0 odd:bg-zinc-50/50">
                        <td className="px-4 py-3 font-semibold text-zinc-500 w-1/3 border-r border-zinc-100">{spec.name}</td>
                        <td className="px-4 py-3 text-zinc-700">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-4 max-w-2xl text-sm text-zinc-650 leading-relaxed">
              <h3 className="text-base font-bold text-zinc-950 mb-2">Delivery Policies</h3>
              <p>
                We dispatch packages within 24 hours of payment confirmations. Orders placed before 2:00 PM EST ship same-day. 
                Tracking links will be generated and emailed automatically upon pickup.
              </p>
              <h4 className="font-bold text-zinc-800 pt-2">Return Guidelines</h4>
              <p>
                NOVA supports a 30-day trial window. If you are unsatisfied, returns can be organized directly in the client settings. 
                Full refund transfers will be initiated once the returns are received at our fulfillment centers.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Mock Customer Reviews Section */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-zinc-900">Verified Reviews ({product.reviews?.length || 0})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {product.reviews && product.reviews.length > 0 ? (
            product.reviews.map((rev) => (
              <div key={rev.id} className="p-5 bg-white border border-zinc-100 rounded-2xl shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm text-zinc-900">{rev.userName}</p>
                    <p className="text-[10px] text-zinc-400 font-medium">{rev.date}</p>
                  </div>
                  <RatingStars rating={rev.rating} size={13} />
                </div>
                <p className="text-zinc-600 text-sm italic">"{rev.comment}"</p>
              </div>
            ))
          ) : (
            <div className="col-span-2 p-6 border border-zinc-100 rounded-xl bg-zinc-50 text-center text-zinc-400 text-sm">
              No customer reviews yet. Be the first to review this product!
            </div>
          )}
        </div>
      </section>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="pt-8 border-t border-zinc-100 space-y-6">
          <h2 className="text-xl font-bold text-zinc-950 tracking-tight font-heading">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((relProd) => (
              <ProductCard key={relProd.id} product={relProd} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

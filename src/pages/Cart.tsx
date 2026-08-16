import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, ArrowRight, ShieldCheck, Truck, Percent, CheckCircle2, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CartItem } from '../components/cart/CartItem';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/ui/EmptyState';

export const Cart: React.FC = () => {
  useDocumentTitle('Shopping Cart — NOVA');
  const navigate = useNavigate();
  const { cartItems, subtotal, shipping, tax, total, clearCart } = useCart();
  const [checkoutStep, setCheckoutStep] = useState<'idle' | 'shipping' | 'processing' | 'success'>('idle');

  // Checkout shipping form fields
  const [shippingDetails, setShippingDetails] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zip: '',
  });

  const handleCheckoutClick = () => {
    setCheckoutStep('shipping');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingDetails({
      ...shippingDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('processing');
    
    // Simulate order placement API latency
    setTimeout(() => {
      setCheckoutStep('success');
      clearCart();
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16 space-y-6 text-left animate-page-enter" style={{ animation: 'page-enter-active 0.3s ease-out forwards' }}>
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Shopping Cart' }]} />

      {/* Header */}
      <div className="border-b border-zinc-100 pb-5">
        <h1 className="text-3xl font-extrabold text-zinc-950 tracking-tight leading-none mb-2">
          Shopping Cart
        </h1>
        <p className="text-zinc-500 text-sm">
          {cartItems.length === 0
            ? 'Your cart is currently empty.'
            : `You have ${cartItems.length} unique items in your cart.`}
        </p>
      </div>

      {cartItems.length === 0 && checkoutStep !== 'success' ? (
        <EmptyState
          icon={ShoppingBag}
          title="Your Cart is Empty"
          description="Looks like you haven't added anything to your cart yet. Browse our marketplace to find modern curated essentials."
          actionText="Browse Collection"
          actionPath="/products"
        />
      ) : checkoutStep === 'success' ? (
        <div className="max-w-md mx-auto text-center py-16 px-6 bg-white border border-zinc-100 rounded-2xl shadow-xs space-y-5 my-10 flex flex-col items-center">
          <div className="p-4 bg-emerald-50 rounded-full text-emerald-600 animate-bounce">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-zinc-950">Order Placed Successfully!</h2>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Thank you for shopping with NOVA. We have received your order and sent a confirmation email containing tracking information.
          </p>
          <div className="p-4 bg-zinc-50 rounded-xl text-left text-xs text-zinc-600 space-y-1.5 w-full border border-zinc-100">
            <p><span className="font-semibold text-zinc-800">Order ID:</span> NOVA-{Math.floor(100000 + Math.random() * 900000)}</p>
            <p><span className="font-semibold text-zinc-800">Shipping to:</span> {shippingDetails.fullName}</p>
            <p><span className="font-semibold text-zinc-800">Delivery Estimate:</span> 3 - 5 business days</p>
          </div>
          <button
            onClick={() => {
              setCheckoutStep('idle');
              navigate('/products');
            }}
            className="w-full py-3 bg-zinc-950 hover:bg-zinc-800 text-white rounded-lg text-sm font-semibold transition-colors shadow-sm cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cart Line Items list OR Shipping details form */}
          <div className="lg:col-span-8 bg-white border border-zinc-100 rounded-2xl p-6 shadow-2xs">
            {checkoutStep === 'shipping' ? (
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
                  <h2 className="text-lg font-bold text-zinc-950">Shipping Details</h2>
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('idle')}
                    className="flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-950 font-medium"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back to Cart
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="fullName" className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      required
                      value={shippingDetails.fullName}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className="w-full p-2.5 border border-zinc-200 rounded-lg text-sm bg-zinc-50 focus:bg-white focus:border-zinc-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={shippingDetails.email}
                      onChange={handleInputChange}
                      placeholder="jane.doe@example.com"
                      className="w-full p-2.5 border border-zinc-200 rounded-lg text-sm bg-zinc-50 focus:bg-white focus:border-zinc-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                      Delivery Address
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      required
                      value={shippingDetails.address}
                      onChange={handleInputChange}
                      placeholder="123 Main St, Apt 4B"
                      className="w-full p-2.5 border border-zinc-200 rounded-lg text-sm bg-zinc-50 focus:bg-white focus:border-zinc-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="city" className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      required
                      value={shippingDetails.city}
                      onChange={handleInputChange}
                      placeholder="New York"
                      className="w-full p-2.5 border border-zinc-200 rounded-lg text-sm bg-zinc-50 focus:bg-white focus:border-zinc-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="zip" className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                      ZIP / Postal Code
                    </label>
                    <input
                      type="text"
                      id="zip"
                      name="zip"
                      required
                      value={shippingDetails.zip}
                      onChange={handleInputChange}
                      placeholder="10001"
                      className="w-full p-2.5 border border-zinc-200 rounded-lg text-sm bg-zinc-50 focus:bg-white focus:border-zinc-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-zinc-950 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors shadow-sm cursor-pointer"
                >
                  Pay & Place Order (${total.toFixed(2)})
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : checkoutStep === 'processing' ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <Loader2 className="w-10 h-10 text-brand-600 animate-spin" />
                <h3 className="text-lg font-bold text-zinc-900">Processing Your Payment</h3>
                <p className="text-zinc-500 text-sm">Please do not refresh the page or click back.</p>
              </div>
            ) : (
              <div className="divide-y divide-zinc-100">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>

          {/* Right: Checkout Order Summary info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-zinc-100 rounded-2xl p-6 shadow-2xs space-y-6">
              <h3 className="text-base font-bold text-zinc-900 pb-3 border-b border-zinc-100">
                Order Summary
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-zinc-900">${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-zinc-600">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-zinc-400" /> Shipping
                  </span>
                  <span className="font-semibold text-zinc-900">
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between text-zinc-600">
                  <span className="flex items-center gap-1.5">
                    <Percent className="w-4 h-4 text-zinc-400" /> Tax (8%)
                  </span>
                  <span className="font-semibold text-zinc-900">${tax.toFixed(2)}</span>
                </div>

                {shipping > 0 && (
                  <p className="text-[10px] text-zinc-400 italic">
                    Add ${(100 - subtotal).toFixed(2)} more to qualify for Free Shipping!
                  </p>
                )}

                <div className="border-t border-zinc-100 pt-4 flex justify-between text-base font-bold text-zinc-950">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {checkoutStep === 'idle' && (
                <div className="space-y-3 pt-2">
                  <button
                    onClick={handleCheckoutClick}
                    className="w-full py-3 bg-zinc-950 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors shadow-sm cursor-pointer"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    to="/products"
                    className="w-full py-3 border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </Link>
                </div>
              )}
            </div>

            {/* Badges/Trust markers */}
            <div className="flex flex-col gap-3 p-4 bg-zinc-50 border border-zinc-100 rounded-2xl text-xs text-zinc-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-600" />
                <span className="font-semibold text-zinc-800">Secure Payments</span>
              </div>
              <p>Your transactions are shielded with industrial bank-grade SSL encryptions.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

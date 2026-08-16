import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Eye, Heart } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';

export const About: React.FC = () => {
  useDocumentTitle('About Us — NOVA');
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16 space-y-12 text-left animate-page-enter" style={{ animation: 'page-enter-active 0.3s ease-out forwards' }}>
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'About Us' }]} />

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-zinc-950 text-white py-16 md:py-24 px-6 md:px-12 flex flex-col items-center text-center space-y-6">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight font-heading leading-tight">
          NOVA — Modern Marketplace
        </h1>
        <p className="text-zinc-400 text-sm md:text-base max-w-xl leading-relaxed">
          Curated essentials, thoughtful design, and everyday technology. We believe that utility and premium aesthetics should seamlessly coexist in our daily habits.
        </p>
      </section>

      {/* Grid: Story & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 tracking-tight">Our Story</h2>
          <p className="text-zinc-650 text-sm md:text-base leading-relaxed">
            Founded in 2026, NOVA was born out of frustration with cluttered, low-quality e-commerce alternatives. 
            We wanted to build a single, beautiful destination offering premium gear that combines timeless structural utility with modern, clean styling.
          </p>
          <p className="text-zinc-650 text-sm md:text-base leading-relaxed">
            We collaborate with boutique designers, master leather workers, and technology engineers to develop collections 
            that excel in daily workspaces, athletic routines, and home sanctuaries.
          </p>
        </div>
        <div className="relative rounded-2xl overflow-hidden aspect-video bg-zinc-50 border border-zinc-100 shadow-md">
          <img
            src="https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800&auto=format&fit=crop&q=80"
            alt="NOVA Design Process"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </section>

      {/* Core values */}
      <section className="space-y-8 pt-6 border-t border-zinc-100">
        <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 tracking-tight text-center">Core Pillars</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pillar 1 */}
          <div className="p-6 bg-white border border-zinc-100 rounded-2xl space-y-3 shadow-2xs hover:shadow-xs transition-shadow">
            <div className="p-3 bg-brand-50 text-brand-600 rounded-xl w-fit">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-zinc-900 text-base">Thoughtful Utility</h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              We design and filter items based on their core purpose. Every curve, stitch, and sensor is engineered for real-life usage.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="p-6 bg-white border border-zinc-100 rounded-2xl space-y-3 shadow-2xs hover:shadow-xs transition-shadow">
            <div className="p-3 bg-brand-50 text-brand-600 rounded-xl w-fit">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-zinc-900 text-base">Premium Aesthetics</h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Minimalism is key. We focus on neutral shades, clean lines, and soft shapes that enhance workspaces without adding visual clutter.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="p-6 bg-white border border-zinc-100 rounded-2xl space-y-3 shadow-2xs hover:shadow-xs transition-shadow">
            <div className="p-3 bg-brand-50 text-brand-600 rounded-xl w-fit">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-zinc-900 text-base">Responsible Craft</h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              From certified organic cotton to local fair-trade workshops, we strive to make ethical production the default, not the exception.
            </p>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="text-center pt-8 border-t border-zinc-100">
        <div className="inline-flex flex-col items-center space-y-4 max-w-md mx-auto">
          <h3 className="text-lg font-bold text-zinc-950">Ready to explore?</h3>
          <p className="text-zinc-550 text-xs md:text-sm leading-relaxed">
            Take a look at our complete product catalog and discover items designed to complement your modern routine.
          </p>
          <button
            onClick={() => navigate('/products')}
            className="px-6 py-2.5 bg-zinc-950 text-white hover:bg-zinc-800 rounded-lg text-sm font-semibold transition-all shadow-xs cursor-pointer"
          >
            Start Shopping
          </button>
        </div>
      </section>
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import SizingGuide from './components/SizingGuide';
import ProductCatalog from './components/ProductCatalog';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import { Product, CartItem, NailSize } from './types';
import { ArrowRight, HelpCircle, Check, Info, ShieldCheck, Heart, Sparkles, Instagram, Facebook } from 'lucide-react';

const PRODUCT_DATA: Product[] = [
  {
    id: 'soft-sage',
    name: 'Soft Sage Finish',
    description: 'An organic, muted pistachio green lacquer with a signature velvety ultra-matte finish.',
    price: 34.0,
    imageUrl: '/src/assets/images/sage_nail_product_1780966778825.png',
    rating: 4.9,
    label: 'New Release',
    colorHex: '#8a9a8e',
  },
  {
    id: 'slate-gray',
    name: 'Slate Gray Gloss',
    description: 'Sleek, avant-garde slate gray finish. Inspired by minimalist modern industrial aesthetics.',
    price: 34.0,
    imageUrl: '/src/assets/images/slate_nail_product_1780966793623.png',
    rating: 4.8,
    label: 'Top Seller',
    colorHex: '#50606f',
  },
  {
    id: 'oatmeal-linen',
    name: 'Oatmeal Linen',
    description: 'Sophisticated chalky oat beige with organic warmth. A natural skin-tone enhancer.',
    price: 32.0,
    imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    colorHex: '#e5e1d8',
  },
  {
    id: 'terracotta-clay',
    name: 'Terracotta Clay',
    description: 'A textured, earthy muted red-clay finish that pairs perfectly with warm sunset palettes.',
    price: 36.0,
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    label: 'Warm Finish',
    colorHex: '#c08a70',
  },
  {
    id: 'milk-oat-pearl',
    name: 'Milk Oat Pearl',
    description: 'Fine translucent milky ivory topped with a multi-tonal chrome pearl glaze. Glimmers under natural light.',
    price: 38.0,
    imageUrl: 'https://images.unsplash.com/photo-1632345031435-8797b2d58045?auto=format&fit=crop&q=80&w=600',
    rating: 5.0,
    label: 'Lustrous Glow',
    colorHex: '#f1ebd9',
  },
  {
    id: 'forest-moss',
    name: 'Forest Moss Gloss',
    description: 'Deep high-shine evergreen lacquered finish. Evokes quiet pine woodlands at dawn.',
    price: 36.0,
    imageUrl: 'https://images.unsplash.com/photo-1607606327832-6466f2425c46?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    colorHex: '#253429',
  },
  {
    id: 'espresso-matte',
    name: 'Espresso Matte',
    description: 'A dark, rich roasted cocoa matte finish. Strikingly bold but classically elegant.',
    price: 34.0,
    imageUrl: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    label: 'Trending',
    colorHex: '#3d2b20',
  },
  {
    id: 'silk-chiffon',
    name: 'Silk Chiffon Sheer',
    description: 'Gracefully sheer, ultra-glossy champagne blush overlay for a natural pristine look.',
    price: 32.0,
    imageUrl: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    colorHex: '#f6ebd0',
  },
];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedGlobalSize, setSelectedGlobalSize] = useState<NailSize | null>(null);
  const [activeSection, setActiveSection] = useState('hero');

  // Add Item to interactive Cart
  const handleAddToCart = (product: Product, size: NailSize) => {
    const itemId = `${product.id}-${size}`;
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === itemId);
      if (existing) {
        return prevItems.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prevItems,
        {
          id: itemId,
          product,
          selectedSize: size,
          quantity: 1,
        },
      ];
    });
    // Open drawer automatically when an item is added
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleApplyGlobalSize = (size: NailSize) => {
    setSelectedGlobalSize(size);
    // Auto scroll user to the shop catalog to see their sizes synchronized
    setTimeout(() => {
      const shopCatalog = document.getElementById('catalog');
      if (shopCatalog) {
        shopCatalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection('catalog');
      }
    }, 450);
  };

  const handleScrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-primary/25">
      {/* Premium Header */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Hero Boutique Section */}
      <section id="hero" className="relative pt-32 pb-24 md:py-36 bg-[#fbf9f7] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 h-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content Area */}
          <div className="space-y-8 lg:col-span-6 animate-fade-in text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 text-[10px] tracking-widest uppercase text-primary font-bold bg-primary/10 px-3 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Accessible Luxury • Handcrafted Polish</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-on-surface font-serif leading-none">
              Press-On Artistry <br />
              <span className="text-[#536257] italic">Refined</span>
            </h1>

            <p className="text-on-surface-variant text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Welcome to <span className="font-serif font-bold text-primary">tailleXS</span>. We curate high-fashion couture press-on nail sets, crafted with premium gel surfaces for instant salon-perfect shape with zero chemical damage.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <button
                onClick={() => handleScrollToSection('catalog')}
                className="px-8 py-4 bg-[#536257] text-white text-xs font-bold uppercase tracking-wider rounded-sm hover:opacity-95 hover:scale-[1.02] flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
              >
                <span>Browse Finishes</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={() => handleScrollToSection('sizing')}
                className="px-8 py-4 bg-transparent text-on-surface text-xs font-bold uppercase tracking-wider rounded-sm border border-outline hover:bg-surface-container transition-all cursor-pointer"
              >
                Find My Size
              </button>
            </div>

            {/* Micro details bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-outline-variant/30 text-center lg:text-left">
              <div>
                <p className="text-xl md:text-2xl font-serif font-bold text-primary">100%</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Vegan &amp; Clean</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-serif font-bold text-primary">Zero</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Glue Damage</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-serif font-bold text-primary">XS-L</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Perfect Sizing</p>
              </div>
            </div>
          </div>

          {/* Hero Right Image Split Display */}
          <div className="lg:col-span-6 relative w-full aspect-video lg:aspect-square overflow-hidden rounded-2xl border border-outline-variant/30 shadow-lg group">
            <img
              src="/src/assets/images/hero_press_on_1780966760401.png"
              alt="Luxury minimalist hands showing custom press-on nails set and warm editorial linen backdrop styling"
              className="w-full h-full object-cover grayscale-10 group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            {/* Soft decorative bottom lens */}
            <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          </div>

        </div>
      </section>

      {/* Sizing suite area */}
      <SizingGuide
        onApplySizePreference={handleApplyGlobalSize}
        selectedGlobalSize={selectedGlobalSize}
      />

      {/* Showcase collection catalog area */}
      <ProductCatalog
        products={PRODUCT_DATA}
        onAddToCart={handleAddToCart}
        selectedGlobalSize={selectedGlobalSize}
      />

      {/* Elegant About / Story segment */}
      <section id="about" className="py-24 bg-surface-container-low border-t border-b border-outline-variant/20 scroll-mt-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story text (7/12 width) */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[10px] font-bold tracking-widest text-[#737873] uppercase">
                Atelier Narrative
              </span>
              
              <h2 className="text-3xl md:text-5xl font-bold font-serif text-primary">
                Precision Handcrafted, Made for You.
              </h2>

              <p className="text-[#434844] text-sm md:text-base leading-relaxed">
                Founded with a relentless dedication to pure lines and clean cosmetics, <span className="font-serif font-semibold text-primary">tailleXS</span> bridges the gap between premium salon aesthetics and fast, protective convenience. We believe beautiful hands shouldn’t require hours under UV lamps or hazardous acrylic vapor.
              </p>

              <p className="text-[#434844] text-sm md:text-base leading-relaxed">
                Each premium design set is hand-finished with up to 7 coats of professional-grade gel armor lacquer, creating beautiful bounce-back durability that holds its natural curvature. Fully water-safe, easily reusable, and curated to blend harmoniously with high-end, neutral wardrobe styling.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs font-semibold text-on-surface">
                <div className="flex items-center space-x-2.5">
                  <div className="p-1 rounded-full bg-primary/10 text-primary">
                    <Check className="w-4 h-4" />
                  </div>
                  <span>10-Minute Instant Application</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <div className="p-1 rounded-full bg-primary/10 text-primary">
                    <Check className="w-4 h-4" />
                  </div>
                  <span>Reusable up to 5 times</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <div className="p-1 rounded-full bg-primary/10 text-primary">
                    <Check className="w-4 h-4" />
                  </div>
                  <span>Waterproof &amp; High-gloss</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <div className="p-1 rounded-full bg-primary/10 text-primary">
                    <Check className="w-4 h-4" />
                  </div>
                  <span>Includes full prep-kit</span>
                </div>
              </div>
            </div>

            {/* Interactive features card (5/12 width) */}
            <div className="lg:col-span-5 bg-white p-8 rounded-2xl border border-outline-variant/40 space-y-6 shadow-sm">
              <h3 className="text-lg font-bold font-serif text-[#536257]">What is in your tailleXS Atelier kit?</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Every purchase receives a complimentary luxury application toolkit to unlock a flawless salon finish right at home:
              </p>

              <ul className="divide-y divide-outline-variant/20 text-xs space-y-3">
                <li className="pt-3 first:pt-0 flex justify-between">
                  <span className="font-semibold text-on-surface">Custom gel-coated nails</span>
                  <span className="text-on-surface-variant">24 tips (All sizing sets)</span>
                </li>
                <li className="pt-3 flex justify-between">
                  <span className="font-semibold text-on-surface">Atelier adhesive pads</span>
                  <span className="text-on-surface-variant">2 sheets (Double-sided)</span>
                </li>
                <li className="pt-3 flex justify-between">
                  <span className="font-semibold text-on-surface">Precision mini buffer</span>
                  <span className="text-on-surface-variant">1 piece (Organic grain)</span>
                </li>
                <li className="pt-3 flex justify-between">
                  <span className="font-semibold text-on-surface">Cleansing pads</span>
                  <span className="text-on-surface-variant">2 pads (70% IPA)</span>
                </li>
                <li className="pt-3 flex justify-between">
                  <span className="font-semibold text-on-surface">Orange cuticle wand</span>
                  <span className="text-on-surface-variant">1 piece (Natural birch wood)</span>
                </li>
              </ul>

              <div className="pt-2">
                <button
                  onClick={() => handleScrollToSection('catalog')}
                  className="w-full py-3 bg-[#50606f] text-white text-xs font-bold uppercase tracking-wider rounded hover:opacity-95 transition-opacity"
                >
                  Adopt Curated Finishes
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer Branding Area */}
      <footer className="bg-surface-container-low w-full border-t border-outline-variant pr-0">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12 font-sans">
          
          {/* Logo Brand Segment */}
          <div className="space-y-4">
            <span className="font-serif font-extrabold text-2xl tracking-widest text-[#536257] uppercase">
              tailleXS
            </span>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Handcrafted precision metrics for a flawless, damage-free salon-look luxury finish in the comfort of your home.
            </p>
            <div className="flex space-x-2.5 text-primary">
              <button className="p-2 bg-white rounded-full hover:bg-primary hover:text-white transition-all shadow-xs cursor-pointer">
                <Instagram className="w-4 h-4" />
              </button>
              <button className="p-2 bg-white rounded-full hover:bg-primary hover:text-white transition-all shadow-xs cursor-pointer">
                <Facebook className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-primary">Shop &amp; Learn</h4>
            <ul className="space-y-2 text-xs text-on-surface-variant font-medium">
              <li>
                <button onClick={() => handleScrollToSection('catalog')} className="hover:text-primary transition-colors cursor-pointer">
                  Minimalist Catalog
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('sizing')} className="hover:text-primary transition-colors cursor-pointer">
                  Interactive Calculator
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('sizing')} className="hover:text-primary transition-colors cursor-pointer">
                  Standard Metric Grid
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-primary">Assistance</h4>
            <ul className="space-y-2 text-xs text-on-surface-variant font-medium">
              <li><span className="text-on-surface-variant">Sizing Troubleshooting</span></li>
              <li><span className="text-on-surface-variant">Shipping Policy &amp; Rates</span></li>
              <li><span className="text-on-surface-variant">Contact Atelier Care</span></li>
            </ul>
          </div>

          {/* Sizing quick selection tool in footer */}
          <div className="space-y-4 bg-white p-5 rounded-xl border border-outline-variant/35 shadow-xs">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-primary">Quick Sizer</h4>
            <p className="text-[11px] text-on-surface-variant">
              Quickly lock in your size profile to instantly restrict catalog display sizes.
            </p>
            <div className="grid grid-cols-4 gap-1.5 pt-2">
              {(['XS', 'S', 'M', 'L'] as NailSize[]).map((size) => {
                const isActive = selectedGlobalSize === size;
                return (
                  <button
                    key={size}
                    onClick={() => handleApplyGlobalSize(size)}
                    className={`py-1.5 text-[10px] font-bold rounded transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#536257] text-white'
                        : 'bg-surface border border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-low'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        <div className="px-6 py-6 border-t border-outline-variant/30 text-center max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant font-medium">
          <p>© 2026 tailleXS Atelier. Crafted with exceptional detail. Built with Antigravity.</p>
          <div className="flex space-x-4">
            <span>Privacy Terms</span>
            <span>Atelier Code of Ethics</span>
          </div>
        </div>
      </footer>

      {/* Cart side-drawer sliding panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Secure checkout screen dialog */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

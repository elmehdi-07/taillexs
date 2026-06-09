/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShoppingBag, HelpCircle, Menu, Info, Layers, Tag } from 'lucide-react';

interface NavbarProps {
  onOpenCart: () => void;
  cartCount: number;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function Navbar({
  onOpenCart,
  cartCount,
  activeSection,
  setActiveSection,
}: NavbarProps) {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToElement = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed navbar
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
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-surface/90 backdrop-blur-md py-3 shadow-xs border-outline-variant/30'
            : 'bg-transparent py-5 border-transparent'
        }`}
        id="navbar-main"
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo / Brand Name */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => scrollToElement('hero')}
              className="text-2xl md:text-3xl font-bold tracking-widest text-on-surface hover:opacity-80 transition-opacity font-serif uppercase cursor-pointer"
              id="brand-logo"
            >
              tailleXS
            </button>
            <span className="text-[9px] tracking-wider uppercase bg-primary/10 text-primary px-1.5 py-0.5 rounded font-sans font-medium hidden sm:inline-block">
              Premium Press-on
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-widest uppercase">
            <button
              onClick={() => scrollToElement('catalog')}
              className={`hover:text-primary transition-all duration-200 pb-1 cursor-pointer ${
                activeSection === 'catalog'
                  ? 'text-primary border-b border-primary'
                  : 'text-on-surface-variant'
              }`}
              id="nav-link-shop"
            >
              Shop
            </button>
            <button
              onClick={() => scrollToElement('sizing')}
              className={`hover:text-primary transition-all duration-200 pb-1 cursor-pointer ${
                activeSection === 'sizing'
                  ? 'text-primary border-b border-primary'
                  : 'text-on-surface-variant'
              }`}
              id="nav-link-sizing"
            >
              Sizing Guide
            </button>
            <button
              onClick={() => scrollToElement('about')}
              className={`hover:text-primary transition-all duration-200 pb-1 cursor-pointer ${
                activeSection === 'about'
                  ? 'text-primary border-b border-primary'
                  : 'text-on-surface-variant'
              }`}
              id="nav-link-about"
            >
              About
            </button>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full hover:bg-surface-container-low text-on-surface transition-all duration-200 cursor-pointer"
              aria-label="Open Shopping Cart"
              id="cart-button-trigger"
            >
              <ShoppingBag className="w-5 h-5 text-on-surface" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-on-primary text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full hover:bg-surface-container-low text-on-surface transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
              id="mobile-menu-trigger"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-on-surface/40 backdrop-blur-xs transition-opacity duration-300"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute top-0 right-0 w-80 h-full bg-surface shadow-2xl p-8 flex flex-col justify-start space-y-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-4 border-b border-outline-variant/30">
              <span className="text-xl font-serif font-bold uppercase tracking-widest text-primary">
                tailleXS
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-on-surface hover:text-primary"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col space-y-6 text-sm font-semibold tracking-widest uppercase">
              <button
                onClick={() => scrollToElement('catalog')}
                className="flex items-center space-x-4 text-left hover:text-primary transition-colors py-2 border-b border-outline-variant/10"
              >
                <Tag className="w-4 h-4 text-primary" />
                <span>Shop Catalog</span>
              </button>
              <button
                onClick={() => scrollToElement('sizing')}
                className="flex items-center space-x-4 text-left hover:text-primary transition-colors py-2 border-b border-outline-variant/10"
              >
                <Layers className="w-4 h-4 text-primary" />
                <span>Sizing Calculator</span>
              </button>
              <button
                onClick={() => scrollToElement('about')}
                className="flex items-center space-x-4 text-left hover:text-primary transition-colors py-2 border-b border-outline-variant/10"
              >
                <Info className="w-4 h-4 text-primary" />
                <span>Our Story / About</span>
              </button>
            </div>

            <div className="pt-8 border-t border-outline-variant/30 mt-auto text-xs text-on-surface-variant text-center space-y-2">
              <p className="font-serif italic font-medium">Accessible Luxury for Your Nails</p>
              <p className="text-[10px]">© 2026 tailleXS. All rights reserved.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

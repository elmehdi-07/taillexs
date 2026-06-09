/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, Lock, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  // Calculate pricing metrics
  const itemTotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingFee = itemTotal > 50 ? 0 : 5.95;
  const luxuryTax = itemTotal * 0.08; // 8% sales tax calculation
  const grandTotal = itemTotal + shippingFee + luxuryTax;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      aria-labelledby="slide-over-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 overflow-hidden">
        {/* Backdrop filter overlay */}
        <div
          className="absolute inset-0 bg-[#1b1c1b]/45 backdrop-blur-xs transition-opacity duration-300"
          onClick={onClose}
          id="cart-backdrop"
        />

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          {/* Animated Slide Drawer container */}
          <div
            className="pointer-events-auto w-screen max-w-md bg-background text-on-background flex flex-col h-full shadow-2xl border-l border-outline-variant/35 animate-slide-in"
            style={{
              animation: 'slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            }}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low">
              <div className="flex items-center space-x-2.5">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-serif font-bold text-on-surface uppercase tracking-wider">
                  Your Nail Bag
                </h2>
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-mono font-medium">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 -mr-2 text-on-surface hover:text-primary rounded-full hover:bg-surface-container transition-colors cursor-pointer"
                aria-label="Close cart drawer"
                id="close-cart-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content list */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-[#737873]">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif font-bold text-lg text-on-surface">Your bag is empty</h3>
                    <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
                      Explore our high-fashion luxury finishes and find your custom style to get started.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="mt-2 px-6 py-2.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-sm hover:opacity-90 cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Shipping status promotion info banner */}
                  <div className="p-3 bg-primary/5 rounded border border-primary/10 text-[11px] text-primary flex justify-between items-center">
                    <span>
                      {itemTotal >= 50 ? (
                        <strong>🎉 Compliments of tailleXS: Free Shipping Activated!</strong>
                      ) : (
                        <>Add <strong>${(50 - itemTotal).toFixed(2)}</strong> more for premium free shipping.</>
                      )}
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse flex-shrink-0" />
                  </div>

                  {/* Cart Item Row list */}
                  <div className="divide-y divide-outline-variant/20">
                    {cartItems.map((item) => (
                      <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex space-x-4">
                        <div className="w-20 h-20 bg-surface-container rounded-lg overflow-hidden flex-shrink-0 border border-outline-variant/30">
                          <img
                            src={item.product.imageUrl}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-serif font-bold text-sm text-on-surface">
                                {item.product.name}
                              </h4>
                              <p className="text-[11px] text-on-surface-variant font-medium uppercase tracking-wider mt-0.5">
                                Size: <span className="text-primary font-bold">{item.selectedSize}</span>
                              </p>
                            </div>
                            <span className="font-serif text-sm font-bold text-on-surface">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>

                          <div className="flex justify-between items-center mt-2">
                            {/* Quantity Adjusters */}
                            <div className="flex items-center border border-outline-variant/50 rounded-sm bg-white overflow-hidden">
                              <button
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="p-1 px-2.5 hover:bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                                aria-label="Decrease quantity"
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 font-mono text-xs font-bold text-on-surface">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="p-1 px-2.5 hover:bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Delete button */}
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="p-1.5 text-on-surface-variant hover:text-red-700 hover:bg-red-50 rounded transition-colors cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Calculator Summary */}
            {cartItems.length > 0 && (
              <div className="border-t border-outline-variant/30 px-6 py-6 bg-surface-container-low space-y-4">
                <div className="space-y-2 text-xs text-on-surface-variant">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono">${itemTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Organic Packaging &amp; Shipping</span>
                    <span className="font-mono">
                      {shippingFee === 0 ? 'Complimentary' : `$${shippingFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Boutique Tax Estimation (8%)</span>
                    <span className="font-mono">${luxuryTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-outline-variant/20 text-on-surface text-sm font-bold">
                    <span>Order Total</span>
                    <span className="font-mono font-extrabold text-base text-primary">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <button
                    onClick={onProceedToCheckout}
                    className="w-full py-3.5 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-sm hover:opacity-95 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2.5 shadow-md cursor-pointer"
                    id="checkout-trigger-btn"
                  >
                    <Lock className="w-4 h-4 text-white" />
                    <span>Proceed to Checkout</span>
                  </button>
                  <p className="text-[10px] text-on-surface-variant text-center leading-normal">
                    Secure checkout powered by bank-grade SSL luxury protocol. Complimentary premium gift wrap included on all orders.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Embedded keyframes for sliding in smoothly */}
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingCart, Star, Heart, Sliders, Check, CircleDot } from 'lucide-react';
import { Product, NailSize } from '../types';

interface ProductCatalogProps {
  products: Product[];
  onAddToCart: (product: Product, size: NailSize) => void;
  selectedGlobalSize: NailSize | null;
}

export default function ProductCatalog({
  products,
  onAddToCart,
  selectedGlobalSize,
}: ProductCatalogProps) {
  const [selectedSizes, setSelectedSizes] = useState<Record<string, NailSize>>({});
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [filterMode, setFilterMode] = useState<'all' | 'new' | 'popular'>('all');

  const handleSizeSelect = (productId: string, size: NailSize) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const getEffectiveSize = (productId: string): NailSize => {
    // If user made a custom selection, use it.
    if (selectedSizes[productId]) {
      return selectedSizes[productId];
    }
    // Otherwise, pre-select the globably calculated size, if available.
    if (selectedGlobalSize) {
      return selectedGlobalSize;
    }
    // Default to 'M'
    return 'M';
  };

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => ({ ...prev, [productId]: !prev[productId] }));
  };

  const filteredProducts = products.filter((product) => {
    if (filterMode === 'new') return product.label?.toLowerCase().includes('new');
    if (filterMode === 'popular') return product.rating >= 4.8;
    return true;
  });

  return (
    <section id="catalog" className="py-24 bg-white scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-outline-variant/30">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary/80">
              The Collection
            </span>
            <h2 className="text-3xl md:text-5xl font-mono tracking-tight text-on-surface font-serif mt-2">
              Boutique Finishes
            </h2>
          </div>
          
          {/* Collection Filter Controls */}
          <div className="flex items-center space-x-2 mt-6 md:mt-0 overflow-x-auto py-1 scrollbar-none">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-primary text-white shadow-xs'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              All Designs
            </button>
            <button
              onClick={() => setFilterMode('new')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                filterMode === 'new'
                  ? 'bg-primary text-white shadow-xs'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              New Release
            </button>
            <button
              onClick={() => setFilterMode('popular')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                filterMode === 'popular'
                  ? 'bg-primary text-white shadow-xs'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              Top Rated
            </button>
          </div>
        </div>

        {/* Sync Status Banner */}
        {selectedGlobalSize && (
          <div className="mb-8 flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-lg animate-fade-in">
            <div className="flex items-center space-x-3 text-primary text-sm font-medium">
              <CircleDot className="w-4 h-4 animate-pulse flex-shrink-0" />
              <span>
                Smart Sync Active: Pre-selected your calculated size <strong>({selectedGlobalSize})</strong> on all listings.
              </span>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-primary">
              Active Sync
            </span>
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => {
            const currentSize = getEffectiveSize(product.id);
            const isFav = favorites[product.id] || false;
            
            return (
              <div
                key={product.id}
                className="group flex flex-col bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/35 transition-all duration-300 hover:shadow-md hover:border-outline-variant/60 relative"
                onMouseEnter={() => setHoveredProductId(product.id)}
                onMouseLeave={() => setHoveredProductId(null)}
              >
                {/* Floating Tags */}
                <div className="absolute top-4 left-4 z-10 flex flex-col space-y-1">
                  {product.label && (
                    <span className="text-[10px] font-extrabold tracking-widest text-[#243229] uppercase bg-primary-fixed/90 backdrop-blur-xs px-2.5 py-1 rounded shadow-xs">
                      {product.label}
                    </span>
                  )}
                </div>

                {/* Favorite Icon Button */}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 z-10 p-2 bg-white/85 backdrop-blur-xs rounded-full hover:bg-white text-on-surface hover:text-red-600 transition-all duration-200 shadow-xs cursor-pointer"
                  aria-label="Add to favorites"
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-red-600 text-red-600' : 'text-on-surface-variant'}`} />
                </button>

                {/* Product Image Area */}
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-surface-container-high">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Color Dot Swatch Overlaid */}
                  {product.colorHex && (
                    <div className="absolute bottom-3 right-3 flex items-center space-x-1.5 bg-white/90 backdrop-blur-xs px-2 py-1 rounded shadow-xs">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/10 inline-block"
                        style={{ backgroundColor: product.colorHex }}
                      />
                      <span className="text-[10px] font-bold tracking-wider text-on-surface-variant uppercase font-mono">
                        {product.name.split(' ')[1] || 'Tone'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Details Section */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Star ratings */}
                    <div className="flex items-center space-x-1 mb-2">
                      <div className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.floor(product.rating)
                                ? 'fill-current'
                                : 'text-outline-variant'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-semibold text-on-surface-variant font-mono">
                        {product.rating.toFixed(1)}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold font-serif text-on-surface">
                      {product.name}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-1 mb-4 leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div>
                    {/* Size Selector Label */}
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                      <span>Select Size</span>
                      <span className="text-[10px] text-primary lowercase tracking-normal">
                        ({currentSize} size active)
                      </span>
                    </div>

                    {/* Sizing Chips Selection */}
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      {(['XS', 'S', 'M', 'L'] as NailSize[]).map((size) => {
                        const isSelected = currentSize === size;
                        const isRecommended = selectedGlobalSize === size;

                        return (
                          <button
                            key={size}
                            onClick={() => handleSizeSelect(product.id, size)}
                            className={`py-2 text-xs font-bold uppercase rounded transition-all cursor-pointer relative ${
                              isSelected
                                ? 'bg-primary text-white scale-[1.03] shadow-xs'
                                : 'bg-white text-on-surface-variant border border-outline-variant/35 hover:bg-surface-container-low hover:text-on-surface'
                            }`}
                          >
                            <span>{size}</span>
                            {isRecommended && (
                              <span className="absolute -top-1 -right-1 flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Price and Add to Cart Action */}
                    <div className="flex items-center justify-between pt-3 border-t border-outline-variant/20">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-on-surface-variant font-semibold uppercase tracking-wider">
                          Price Set
                        </span>
                        <span className="text-lg font-serif font-extrabold text-on-surface">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>

                      <button
                        onClick={() => onAddToCart(product, currentSize)}
                        className="px-5 py-2.5 bg-[#536257] text-white text-[11px] font-bold uppercase tracking-wider rounded hover:opacity-95 hover:scale-[1.02] flex items-center space-x-2 transition-all cursor-pointer"
                        id={`add-to-cart-${product.id}`}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add To Cart</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

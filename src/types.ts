/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type NailSize = 'XS' | 'S' | 'M' | 'L';

export interface NailInputs {
  thumb: string;
  index: string;
  middle: string;
  ring: string;
  pinky: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  rating: number;
  label?: string; // e.g. "New Finish", "Top Seller", "Limited"
  colorHex?: string; // hex color code of the finish for a round swatch
}

export interface CartItem {
  id: string; // Product ID + '-' + Size
  product: Product;
  selectedSize: NailSize;
  quantity: number;
}

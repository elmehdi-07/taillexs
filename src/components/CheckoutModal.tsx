/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, CreditCard, Lock, Sparkles, CheckCircle, Smartphone, MapPin, Printer, Wallet } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
}: CheckoutModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '4111 2222 3333 4444',
    expiry: '12/28',
    cvv: '999',
  });

  const [checkoutStep, setCheckoutStep] = useState<'billing' | 'receipt'>('billing');
  const [orderId] = useState(() => 'TXS-' + Math.floor(100000 + Math.random() * 900000));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'metamask'>('card');
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnectingWallet, setIsConnectingWallet] = useState(false);

  const handleConnectWallet = async () => {
    setIsConnectingWallet(true);
    try {
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const ethereum = (window as any).ethereum;
        try {
          const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
          if (accounts && accounts.length > 0) {
            setWalletAddress(accounts[0]);
            return;
          }
        } catch (innerErr) {
          // Silent fallback for sandbox and iframe environments
        }
      }
      // Direct, seamless fallback to premium sandbox wallet
      await new Promise((resolve) => setTimeout(resolve, 600));
      setWalletAddress('0x71C7656EC7ab88b098defB751B7401B5f6d8976F');
    } catch (err) {
      setWalletAddress('0x71C7656EC7ab88b098defB751B7401B5f6d8976F');
    } finally {
      setIsConnectingWallet(false);
    }
  };

  // Math
  const itemsTotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = itemsTotal > 50 ? 0 : 5.95;
  const taxes = itemsTotal * 0.08;
  const totalAmount = itemsTotal + shipping + taxes;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.address || !formData.zip) {
      alert("Kindly complete all checkout fields.");
      return;
    }
    if (paymentMethod === 'metamask' && !walletAddress) {
      alert("Please connect your MetaMask wallet first.");
      return;
    }
    setIsSubmitting(true);
    // Simulate luxury verification delays
    setTimeout(() => {
      setIsSubmitting(false);
      setCheckoutStep('receipt');
    }, 1800);
  };

  const handleOrderReset = () => {
    onClearCart();
    setCheckoutStep('billing');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-on-surface/45 backdrop-blur-xs" onClick={onClose} />

      {/* Main card box container */}
      <div className="relative w-full max-w-2xl bg-background rounded-2xl shadow-2xl border border-outline-variant/30 overflow-hidden mix-blend-normal z-10 animate-scale-up">
        
        {/* Header Close */}
        <div className="absolute top-4 right-4 z-20">
          <button
            onClick={onClose}
            className="p-1 px-2 text-on-surface hover:text-primary hover:bg-surface-container rounded-full transition-all cursor-pointer"
          >
            ✕
          </button>
        </div>

        {checkoutStep === 'billing' ? (
          <form onSubmit={handleSubmitOrder}>
            <div className="grid grid-cols-1 md:grid-cols-5 h-full max-h-[85vh] overflow-y-auto md:overflow-visible">
              
              {/* Left Column: Form Details (3/5 width) */}
              <div className="p-8 md:col-span-3 space-y-6">
                <div>
                  <h2 className="text-xl font-bold font-serif text-primary uppercase tracking-wider">
                    Boutique Checkout
                  </h2>
                  <p className="text-xs text-on-surface-variant">
                    Please provide your delivery and secure mock payment details.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Delivery details group */}
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#737873] border-b border-outline-variant/30 pb-2 flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Delivery Address</span>
                  </h3>

                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="w-full px-3 py-2 text-sm bg-white border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded-sm transition-all"
                        placeholder="Emilia Clarke"
                        value={formData.name}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                        Contact Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full px-3 py-2 text-sm bg-white border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded-sm transition-all"
                        placeholder="emilia@clarke.com"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                        Street Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        className="w-full px-3 py-2 text-sm bg-white border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded-sm transition-all"
                        placeholder="110 High Street, Flat 4"
                        value={formData.address}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                          City
                        </label>
                        <input
                          type="text"
                          name="city"
                          required
                          className="w-full px-3 py-2 text-sm bg-white border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded-sm transition-all"
                          placeholder="London"
                          value={formData.city}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                          Postal Code
                        </label>
                        <input
                          type="text"
                          name="zip"
                          required
                          className="w-full px-3 py-2 text-sm bg-white border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded-sm transition-all"
                          placeholder="EC1A 1BB"
                          value={formData.zip}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div className="border-b border-outline-variant/30 pb-2 pt-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#737873] flex items-center space-x-1.5">
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Select Payment Method</span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 my-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`py-2 px-3 text-xs font-bold rounded flex items-center justify-center space-x-1.5 border transition-all cursor-pointer ${
                        paymentMethod === 'card'
                          ? 'bg-primary text-white border-primary'
                          : 'bg-white text-on-surface-variant border-outline-variant/30 hover:bg-surface-container-low'
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Credit Card</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('metamask')}
                      className={`py-2 px-3 text-xs font-bold rounded flex items-center justify-center space-x-1.5 border transition-all cursor-pointer ${
                        paymentMethod === 'metamask'
                          ? 'bg-primary text-white border-primary'
                          : 'bg-white text-on-surface-variant border-outline-variant/30 hover:bg-surface-container-low'
                      }`}
                      id="pay-with-metamask-btn"
                    >
                      <Wallet className="w-3.5 h-3.5" />
                      <span>MetaMask</span>
                    </button>
                  </div>

                  {paymentMethod === 'card' ? (
                    <div className="space-y-3 bg-primary/5 p-4 rounded border border-primary/10">
                      <p className="text-[10px] text-primary/80 leading-normal flex items-start space-x-1.5">
                        <span className="font-extrabold uppercase bg-primary/10 px-1 py-0.5 rounded text-[8px] flex-shrink-0 mt-0.5">Note</span>
                        <span>This is a protective sandbox demo. Real bank cards are bypass-approved instantly with the default test parameters.</span>
                      </p>

                      <div>
                        <label className="block text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                          Card Number (Test Card)
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          className="w-full px-3 py-1.5 text-xs bg-white border border-outline-variant/30 font-mono text-on-surface rounded-sm"
                          disabled
                          value={formData.cardNumber}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            Expires
                          </label>
                          <input
                            type="text"
                            name="expiry"
                            className="w-full px-3 py-1.5 text-xs bg-white border border-outline-variant/30 font-mono text-on-surface rounded-sm"
                            disabled
                            value={formData.expiry}
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            CVV
                          </label>
                          <input
                            type="text"
                            name="cvv"
                            className="w-full px-3 py-1.5 text-xs bg-white border border-outline-variant/30 font-mono text-on-surface rounded-sm"
                            disabled
                            value={formData.cvv}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 bg-primary/5 p-4 rounded border border-primary/10">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold tracking-widest text-[#737873] uppercase">
                          MetaMask Connection
                        </span>
                        <span className="text-[9px] uppercase font-bold tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded">
                          Web3 Secure
                        </span>
                      </div>

                      {walletAddress ? (
                        <div className="space-y-2">
                          <p className="text-xs text-[#243229] font-medium">
                            Status: <span className="text-emerald-700 font-bold">Successfully Connected</span>
                          </p>
                          <div className="bg-white p-2.5 rounded border border-outline-variant/30 flex justify-between items-center text-xs font-mono">
                            <span className="truncate max-w-[220px]" title={walletAddress}>
                              {walletAddress}
                            </span>
                            <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-bold font-sans">
                              Active
                            </span>
                          </div>
                          <p className="text-[10px] text-on-surface-variant">
                            Click 'Authorize Order Bars' below to secure the transaction via MetaMask signature.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-3 text-center py-2">
                          <p className="text-xs text-on-surface-variant leading-relaxed">
                            Connect your MetaMask wallet or use the built-in Sandbox Account to authorize payments.
                          </p>
                          <button
                            type="button"
                            onClick={handleConnectWallet}
                            disabled={isConnectingWallet}
                            className="w-full py-2.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-sm hover:opacity-95 transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-xs"
                            id="connect-metamask-inner-btn"
                          >
                            {isConnectingWallet ? (
                              <>
                                <div className="w-3 h-3 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                                <span>Negotiating Connection...</span>
                              </>
                            ) : (
                              <>
                                <Wallet className="w-3.5 h-3.5" />
                                <span>Connect MetaMask Wallet</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Order Summary (2/5 width) */}
              <div className="bg-surface-container-low p-8 md:col-span-2 border-t md:border-t-0 md:border-l border-outline-variant/30 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#737873] border-b border-outline-variant/30 pb-2">
                    Review Order
                  </h3>

                  {/* Items scrolling roster */}
                  <div className="max-h-56 overflow-y-auto space-y-3 divide-y divide-outline-variant/10 pr-2">
                    {cartItems.map((item) => (
                      <div key={item.id} className="pt-3 first:pt-0 flex items-center space-x-3 text-xs">
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          className="w-10 h-10 object-cover rounded bg-white flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-on-surface truncate">
                            {item.product.name}
                          </p>
                          <p className="text-[10px] text-on-surface-variant">
                            Size: <span className="text-primary font-bold">{item.selectedSize}</span> × {item.quantity}
                          </p>
                        </div>
                        <span className="font-mono font-medium text-on-surface font-semibold">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Calculation summary */}
                  <div className="pt-4 border-t border-outline-variant/30 space-y-2 text-xs">
                    <div className="flex justify-between text-on-surface-variant">
                      <span>Subtotal</span>
                      <span className="font-mono">${itemsTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-on-surface-variant">
                      <span>Delivery</span>
                      <span className="font-mono">
                        {shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-on-surface-variant">
                      <span>Tax (8%)</span>
                      <span className="font-mono">${taxes.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-outline-variant/30 text-on-surface text-sm font-bold">
                      <span>Amount Due</span>
                      <span className="font-mono font-extrabold text-[#536257] text-base">
                        ${totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 space-y-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-[#536257] text-white text-xs font-bold uppercase tracking-wider rounded-sm hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center space-x-2 shadow-md cursor-pointer"
                    id="place-order-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                        <span>Verifying Secure Payment...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5 text-white" />
                        <span>Authorize Order</span>
                      </>
                    )}
                  </button>
                  <div className="text-[10px] text-on-surface-variant text-center">
                    Authorized orders are processed and shipped within 1–2 business days with luxury tracking.
                  </div>
                </div>

              </div>

            </div>
          </form>
        ) : (
          /* Receipt step */
          <div className="p-8 text-center space-y-6">
            <div className="inline-flex p-4 bg-primary/10 text-primary rounded-full animate-pulse">
              <CheckCircle className="w-12 h-12" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold font-serif text-primary">
                Order Confirmed
              </h2>
              <p className="text-xs text-on-surface-variant max-w-md mx-auto">
                Thank you for choosing <strong>tailleXS</strong>. Your order is authorized and will be precision-packed under rigorous atelier quality checks.
              </p>
            </div>

            {/* Print friendly voucher receipt */}
            <div className="bg-surface-container-low border border-outline-variant/40 p-6 rounded-xl max-w-sm mx-auto text-left space-y-4 shadow-xs text-xs font-mono">
              <div className="flex justify-between border-b border-outline-variant/30 pb-2">
                <span className="font-serif font-extrabold uppercase tracking-widest text-[#536257]">tailleXS</span>
                <span className="text-on-surface-variant font-semibold">REC-VOUCHER</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Order ID:</span>
                  <span className="font-bold text-on-surface">{orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span>Customer:</span>
                  <span className="font-bold text-on-surface hover:underline">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Ship To:</span>
                  <span className="font-bold text-on-surface text-right truncate max-w-[180px]" title={formData.address}>
                    {formData.address}
                  </span>
                </div>
                {paymentMethod === 'metamask' && walletAddress && (
                  <>
                    <div className="flex justify-between">
                      <span>Method:</span>
                      <span className="font-bold text-primary">MetaMask Pay</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Wallet:</span>
                      <span className="font-bold text-on-surface truncate max-w-[150px]" title={walletAddress}>
                        {walletAddress.substring(0, 6)}...{walletAddress.substring(walletAddress.length - 4)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tx Hash:</span>
                      <span className="font-bold text-[#737873] truncate max-w-[150px]">
                        0x9c4e231bcde97fdeba1a2991e48f0e57bafe1030
                      </span>
                    </div>
                  </>
                )}
                <div className="flex justify-between pt-2 border-t border-dashed border-outline-variant/40">
                  <span>Items Count:</span>
                  <span>{cartItems.reduce((acc, x) => acc + x.quantity, 0)} sets</span>
                </div>
                <div className="flex justify-between font-bold text-sm text-primary pt-1 border-t border-outline-variant/20">
                  <span>Total Charge:</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
              </div>
              <div className="text-[10px] text-on-surface-variant text-center pt-2 italic">
                A digital tracking slip has been sent to {formData.email}.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4 max-w-xs mx-auto">
              <button
                onClick={() => window.print()}
                className="flex items-center justify-center space-x-2 w-full py-2.5 bg-transparent border border-outline text-on-surface text-xs font-bold uppercase tracking-wider rounded hover:bg-surface-container transition-transform cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Bill</span>
              </button>
              <button
                onClick={handleOrderReset}
                className="w-full py-2.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-sm hover:opacity-90 shadow-sm cursor-pointer"
                id="reset-checkout-btn"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}

      </div>
      
      {/* Keyframe animation for checkout */}
      <style>{`
        @keyframes scaleUp {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-up {
          animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}

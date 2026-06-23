import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeCart(); };
    if (isOpen) document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, closeCart]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const subtotal = getSubtotal();
  const shipping = subtotal >= 999 ? 0 : 99;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-dark-900/60 backdrop-blur-sm"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        id="cart-drawer"
        className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white dark:bg-dark-900 shadow-2xl flex flex-col animate-slide-in-right"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-100 dark:border-dark-700">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-brand-600" />
            <h2 className="font-display font-bold text-lg text-dark-900 dark:text-dark-50">
              Your Bag
            </h2>
            {items.length > 0 && (
              <span className="badge bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400">
                {items.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            )}
          </div>
          <button
            id="close-cart-btn"
            onClick={closeCart}
            className="p-2 rounded-xl text-dark-400 hover:text-dark-700 dark:hover:text-dark-200 hover:bg-dark-100 dark:hover:bg-dark-800 transition-all"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-center py-12">
              <div className="w-20 h-20 bg-brand-50 dark:bg-brand-900/20 rounded-2xl flex items-center justify-center">
                <ShoppingBag size={36} className="text-brand-300 dark:text-brand-600" />
              </div>
              <div>
                <p className="font-semibold text-dark-700 dark:text-dark-200">Your bag is empty</p>
                <p className="text-sm text-dark-400 dark:text-dark-500 mt-1">Start adding ukay finds!</p>
              </div>
              <button onClick={closeCart} className="btn-primary mt-2">
                Browse the Shop
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-3 p-3 rounded-xl bg-dark-50 dark:bg-dark-800 group"
                >
                  <Link
                    to={`/product/${item.product.id}`}
                    onClick={closeCart}
                    className="flex-shrink-0 w-20 h-24 rounded-lg overflow-hidden"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <Link
                        to={`/product/${item.product.id}`}
                        onClick={closeCart}
                        className="text-sm font-semibold text-dark-900 dark:text-dark-50 hover:text-brand-600 dark:hover:text-brand-400 transition-colors line-clamp-2 leading-snug"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.product.id, item.size)}
                        className="flex-shrink-0 p-1 text-dark-300 hover:text-rose-500 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-dark-400 dark:text-dark-500">{item.product.brand}</span>
                      <span className="w-1 h-1 rounded-full bg-dark-300 dark:bg-dark-600" />
                      <span className="text-xs font-medium text-dark-600 dark:text-dark-400">Size: {item.size}</span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1 bg-white dark:bg-dark-700 rounded-lg border border-dark-200 dark:border-dark-600">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                          className="p-1.5 text-dark-500 hover:text-dark-900 dark:hover:text-white transition-colors"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="px-2 text-sm font-semibold text-dark-900 dark:text-dark-50 min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                          className="p-1.5 text-dark-500 hover:text-dark-900 dark:hover:text-white transition-colors"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span className="font-bold text-dark-900 dark:text-dark-50 text-sm">
                        ₱{(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="border-t border-dark-100 dark:border-dark-700 px-6 py-5 space-y-3">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-dark-600 dark:text-dark-400">
                <span>Subtotal</span>
                <span>₱{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-dark-600 dark:text-dark-400">
                <span>Shipping</span>
                {shipping === 0 ? (
                  <span className="text-emerald-600 font-semibold">FREE</span>
                ) : (
                  <span>₱{shipping}</span>
                )}
              </div>
              {shipping > 0 && (
                <p className="text-xs text-dark-400">
                  Add ₱{(999 - subtotal).toLocaleString()} more for free shipping
                </p>
              )}
              <div className="flex justify-between font-bold text-dark-900 dark:text-dark-50 pt-2 border-t border-dark-100 dark:border-dark-700">
                <span>Total</span>
                <span>₱{(subtotal + shipping).toLocaleString()}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              id="checkout-btn"
              onClick={closeCart}
              className="btn-primary w-full justify-between"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/shop"
              onClick={closeCart}
              className="block text-center text-sm text-brand-600 dark:text-brand-400 hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

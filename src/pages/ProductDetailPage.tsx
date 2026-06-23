import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Heart, ShoppingBag, Star, ChevronLeft, ChevronRight,
  Truck, RefreshCcw, ShieldCheck, Share2,
} from 'lucide-react';
import { products } from '../data/products';
import type { ProductSize } from '../types';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import ProductCard from '../components/ui/ProductCard';

const conditionColors: Record<string, string> = {
  'Like New': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  'Excellent': 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-400',
  'Good': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  'Fair': 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400',
};

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  const [imgIdx, setImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggleItem, isWishlisted } = useWishlistStore();

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">😢</div>
        <h1 className="font-display text-2xl font-bold text-dark-900 dark:text-dark-50">Product not found</h1>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addItem(product, selectedSize);
    openCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-enter">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-dark-400 mb-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
          <ArrowLeft size={16} /> Back
        </button>
        <span>/</span>
        <Link to="/shop" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-dark-600 dark:text-dark-300 line-clamp-1">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-dark-100 dark:bg-dark-800 group">
            <img
              src={product.images[imgIdx]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {product.images.length > 1 && (
              <>
                <button
                  onClick={() => setImgIdx((i) => (i - 1 + product.images.length) % product.images.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/90 dark:bg-dark-800/90 rounded-xl shadow hover:bg-white transition-all"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setImgIdx((i) => (i + 1) % product.images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/90 dark:bg-dark-800/90 rounded-xl shadow hover:bg-white transition-all"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2">
              {product.isNew && <span className="badge bg-brand-600 text-white">NEW</span>}
              {discount > 0 && <span className="badge bg-teal-600 text-white">-{discount}% OFF</span>}
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    i === imgIdx ? 'border-brand-600' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-semibold text-brand-600 dark:text-brand-400">{product.brand}</span>
              <span className={`badge text-xs ${conditionColors[product.condition]}`}>{product.condition}</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-dark-900 dark:text-dark-50 leading-tight mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} size={16} className={s <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-dark-200 dark:text-dark-600'} />
                ))}
              </div>
              <span className="text-sm font-semibold text-dark-700 dark:text-dark-300">{product.rating}</span>
              <span className="text-sm text-dark-400">({product.reviewCount} reviews)</span>
              <span className="text-sm text-dark-400">· {product.soldCount} sold</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold text-dark-900 dark:text-dark-50">
              ₱{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xl text-dark-400 line-through">₱{product.originalPrice.toLocaleString()}</span>
            )}
            {discount > 0 && (
              <span className="badge bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-400">Save {discount}%</span>
            )}
          </div>

          {/* Description */}
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">{product.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="tag text-xs">{tag}</span>
            ))}
          </div>

          {/* Size Selector */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-dark-900 dark:text-dark-50">Select Size</span>
              {sizeError && <span className="text-sm text-rose-500">Please select a size</span>}
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  id={`size-${size}`}
                  onClick={() => { setSelectedSize(size); setSizeError(false); }}
                  className={`min-w-[44px] px-3 py-2 rounded-xl border-2 font-semibold text-sm transition-all duration-200 ${
                    selectedSize === size
                      ? 'border-brand-600 bg-brand-600 text-white shadow-brand'
                      : 'border-dark-200 dark:border-dark-600 text-dark-700 dark:text-dark-300 hover:border-brand-400 dark:hover:border-brand-500'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              id="product-add-to-cart-btn"
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-base transition-all duration-200 ${
                added
                  ? 'bg-emerald-500 text-white'
                  : 'bg-brand-600 hover:bg-brand-700 text-white shadow-brand hover:shadow-xl hover:-translate-y-0.5'
              }`}
            >
              <ShoppingBag size={20} />
              {added ? '✓ Added to Bag!' : 'Add to Bag'}
            </button>
            <button
              id="product-wishlist-btn"
              onClick={() => toggleItem(product)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                wishlisted
                  ? 'border-rose-500 bg-rose-500 text-white'
                  : 'border-dark-200 dark:border-dark-600 text-dark-500 dark:text-dark-400 hover:border-rose-400 hover:text-rose-500'
              }`}
              aria-label="Toggle wishlist"
            >
              <Heart size={20} className={wishlisted ? 'fill-white' : ''} />
            </button>
            <button className="p-4 rounded-xl border-2 border-dark-200 dark:border-dark-600 text-dark-500 dark:text-dark-400 hover:border-dark-400 transition-all">
              <Share2 size={20} />
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { icon: ShieldCheck, label: 'Authentic', sub: 'Verified items', color: 'text-teal-600 dark:text-teal-400' },
              { icon: Truck, label: 'Fast Delivery', sub: '2-5 days PH', color: 'text-brand-600 dark:text-brand-400' },
              { icon: RefreshCcw, label: 'Easy Returns', sub: '7-day policy', color: 'text-amber-600 dark:text-amber-400' },
            ].map(({ icon: Icon, label, sub, color }) => (
              <div key={label} className="text-center p-3 rounded-xl bg-dark-50 dark:bg-dark-800">
                <Icon size={20} className={`${color} mx-auto mb-1`} />
                <div className="text-xs font-semibold text-dark-800 dark:text-dark-200">{label}</div>
                <div className="text-xs text-dark-400">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="section-title mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

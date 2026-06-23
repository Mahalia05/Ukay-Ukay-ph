import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import type { Product } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';

interface ProductCardProps {
  product: Product;
}

const conditionColors: Record<string, string> = {
  'Like New': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  'Excellent': 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-400',
  'Good': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  'Fair': 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400',
};

export default function ProductCard({ product }: ProductCardProps) {
  const [imgIdx, setImgIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggleItem, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const firstSize = product.sizes[0];
    addItem(product, firstSize);
    openCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="card group relative overflow-hidden flex flex-col">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden aspect-[3/4] bg-dark-100 dark:bg-dark-800">
        <img
          src={product.images[imgIdx] || product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80';
          }}
        />
        {/* Image dots nav */}
        {product.images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {product.images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.preventDefault(); setImgIdx(i); }}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${i === imgIdx ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        )}
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && (
            <span className="badge bg-brand-600 text-white">NEW</span>
          )}
          {discount > 0 && (
            <span className="badge bg-teal-600 text-white">-{discount}%</span>
          )}
        </div>
        {/* Quick view overlay */}
        <div className="absolute inset-0 bg-dark-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Link
            to={`/product/${product.id}`}
            className="p-2 bg-white dark:bg-dark-800 rounded-xl text-dark-700 dark:text-dark-200 hover:bg-brand-600 hover:text-white transition-all duration-200 shadow-lg"
            title="Quick View"
          >
            <Eye size={18} />
          </Link>
        </div>
        {/* Wishlist button */}
        <button
          id={`wishlist-${product.id}`}
          onClick={(e) => { e.preventDefault(); toggleItem(product); }}
          className={`absolute top-2 right-2 p-2 rounded-xl shadow transition-all duration-200 ${
            wishlisted
              ? 'bg-rose-500 text-white'
              : 'bg-white/90 dark:bg-dark-800/90 text-dark-400 hover:bg-rose-50 hover:text-rose-500'
          }`}
          aria-label="Toggle wishlist"
        >
          <Heart size={16} className={wishlisted ? 'fill-white' : ''} />
        </button>
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-center justify-between gap-1">
          <span className="text-xs text-dark-400 dark:text-dark-500 font-medium">{product.brand}</span>
          <span className={`badge text-[10px] ${conditionColors[product.condition]}`}>
            {product.condition}
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="font-semibold text-dark-900 dark:text-dark-50 text-sm leading-snug hover:text-brand-600 dark:hover:text-brand-400 transition-colors line-clamp-2"
        >
          {product.name}
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex">
            {[1,2,3,4,5].map((s) => (
              <Star
                key={s}
                size={12}
                className={s <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-dark-200 dark:text-dark-600'}
              />
            ))}
          </div>
          <span className="text-xs text-dark-400">({product.reviewCount})</span>
        </div>

        {/* Sizes */}
        <div className="flex flex-wrap gap-1">
          {product.sizes.slice(0, 4).map((size) => (
            <span key={size} className="px-1.5 py-0.5 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 text-[10px] rounded font-medium">
              {size}
            </span>
          ))}
          {product.sizes.length > 4 && (
            <span className="px-1.5 py-0.5 text-dark-400 text-[10px]">+{product.sizes.length - 4}</span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-1">
          <div>
            <span className="text-lg font-bold text-dark-900 dark:text-dark-50">
              ₱{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="ml-2 text-xs text-dark-400 line-through">
                ₱{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <button
            id={`add-to-cart-${product.id}`}
            onClick={handleAddToCart}
            className={`p-2 rounded-xl transition-all duration-200 ${
              added
                ? 'bg-emerald-500 text-white scale-95'
                : 'bg-brand-600 hover:bg-brand-700 text-white hover:shadow-brand hover:-translate-y-0.5'
            }`}
            aria-label="Add to cart"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

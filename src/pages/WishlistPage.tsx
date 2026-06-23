import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '../store/wishlistStore';
import ProductCard from '../components/ui/ProductCard';

export default function WishlistPage() {
  const { items } = useWishlistStore();

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-enter">
      <div className="mb-10">
        <h1 className="section-title flex items-center gap-3 mb-2">
          <Heart className="text-rose-500 fill-rose-500" size={32} /> Wishlist
        </h1>
        <p className="section-subtitle">{items.length} saved item{items.length !== 1 ? 's' : ''}</p>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-5 text-center">
          <div className="w-24 h-24 bg-rose-50 dark:bg-rose-900/20 rounded-2xl flex items-center justify-center">
            <Heart size={40} className="text-rose-300 dark:text-rose-600" />
          </div>
          <div>
            <p className="font-display text-xl font-bold text-dark-800 dark:text-dark-200">No saved items yet</p>
            <p className="text-dark-400 mt-1">Tap the ❤️ on any product to save it here!</p>
          </div>
          <Link to="/shop" className="btn-primary mt-2">Browse the Shop</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

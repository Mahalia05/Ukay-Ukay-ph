import { Link } from 'react-router-dom';
import { Tag } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Promo 1 */}
        <div className="relative overflow-hidden rounded-3xl min-h-[260px] flex flex-col justify-end p-8 bg-gradient-to-br from-brand-700 to-amber-600 group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-12 translate-x-12 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-8 -translate-x-8" />
          <div className="relative z-10">
            <span className="badge bg-white/20 text-white text-xs mb-3 inline-flex items-center gap-1">
              <Tag size={11} /> Flash Sale
            </span>
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              Women's Picks<br />Up to 70% Off
            </h3>
            <p className="text-white/80 text-sm mb-4">Tops, dresses, jeans — all at ukay prices!</p>
            <Link
              to="/shop?category=Women%27s+Tops"
              className="inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-brand-50 transition-colors text-sm"
            >
              Shop Women's
            </Link>
          </div>
        </div>

        {/* Promo 2 */}
        <div className="relative overflow-hidden rounded-3xl min-h-[260px] flex flex-col justify-end p-8 bg-gradient-to-br from-teal-700 to-teal-500 group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-12 translate-x-12 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-8 -translate-x-8" />
          <div className="relative z-10">
            <span className="badge bg-white/20 text-white text-xs mb-3 inline-flex items-center gap-1">
              <Tag size={11} /> Best Sellers
            </span>
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              Branded Sneakers<br />Starting ₱599
            </h3>
            <p className="text-white/80 text-sm mb-4">Nike, Adidas, New Balance — legit finds!</p>
            <Link
              to="/shop?category=Shoes"
              className="inline-flex items-center gap-2 bg-white text-teal-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-teal-50 transition-colors text-sm"
            >
              Shop Shoes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

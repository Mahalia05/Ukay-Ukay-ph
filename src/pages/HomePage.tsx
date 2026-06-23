import HeroBanner from '../components/home/HeroBanner';
import FeaturedCollections from '../components/home/FeaturedCollections';
import PromoBanner from '../components/home/PromoBanner';
import WhyUkay from '../components/home/WhyUkay';
import ProductCard from '../components/ui/ProductCard';
import { products } from '../data/products';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  const featured = products.filter((p) => p.isFeatured).slice(0, 8);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <main>
      <HeroBanner />
      <FeaturedCollections />
      <PromoBanner />

      {/* Featured Products */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-brand-600 dark:text-brand-400 font-semibold text-sm uppercase tracking-widest mb-1 block">Handpicked For You</span>
            <h2 className="section-title">Featured Finds</h2>
          </div>
          <Link to="/shop" className="hidden sm:flex items-center gap-2 text-brand-600 dark:text-brand-400 font-semibold hover:gap-3 transition-all duration-200">
            View All <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-8 sm:hidden">
          <Link to="/shop" className="btn-outline">
            View All Items <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* New Arrivals Strip */}
      <section className="py-16 bg-gradient-to-r from-dark-900 to-dark-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-amber-400 font-semibold text-sm uppercase tracking-widest mb-1 block">Just Dropped</span>
              <h2 className="font-display text-3xl font-bold text-white">New Arrivals</h2>
            </div>
            <Link to="/shop?sort=newest" className="flex items-center gap-2 text-amber-400 font-semibold hover:gap-3 transition-all">
              See All <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <WhyUkay />
    </main>
  );
}

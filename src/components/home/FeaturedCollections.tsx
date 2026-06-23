import { Link } from 'react-router-dom';
import { categories } from '../../data/products';

export default function FeaturedCollections() {
  const catImages: Record<string, string> = {
    "Women's Tops": 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80',
    "Men's Shirts": 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=400&q=80',
    'Dresses': 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80',
    'Pants & Jeans': 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80',
    'Jackets & Outerwear': 'https://images.unsplash.com/photo-1601333144130-8cbb312386b6?w=400&q=80',
    'Bags & Accessories': 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&q=80',
    'Shoes': 'https://images.unsplash.com/photo-1584735175315-9d5df23be5e4?w=400&q=80',
    "Kids' Clothing": 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&q=80',
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <span className="text-brand-600 dark:text-brand-400 font-semibold text-sm uppercase tracking-widest mb-2 block">Browse by Category</span>
        <h2 className="section-title">Shop the Collection</h2>
        <p className="section-subtitle mt-3">From tops to shoes — find your perfect ukay find</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((cat, idx) => (
          <Link
            key={cat.name}
            to={`/shop?category=${encodeURIComponent(cat.name)}`}
            id={`category-${cat.name.replace(/\s+/g, '-').toLowerCase()}`}
            className="group relative overflow-hidden rounded-2xl aspect-square bg-dark-100 dark:bg-dark-800 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
            style={{ animationDelay: `${idx * 0.05}s` }}
          >
            <img
              src={catImages[cat.name]}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-card-gradient" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="text-2xl mb-0.5">{cat.icon}</div>
              <div className="text-white font-semibold text-sm leading-tight">{cat.name}</div>
              <div className="text-white/70 text-xs mt-0.5">{cat.count} items</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

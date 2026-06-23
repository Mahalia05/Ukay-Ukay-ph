import { Link } from 'react-router-dom';
import { ArrowRight, Tag, Sparkles } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden min-h-[80vh] flex items-center">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-hero-gradient opacity-90" />

      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 left-1/3 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-teal-500/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '0.8s' }} />

      {/* Floating cards */}
      <div className="absolute right-8 top-1/4 hidden xl:block animate-float" style={{ animationDelay: '0.3s' }}>
        <div className="glass rounded-2xl p-4 text-white w-52">
          <div className="text-xs font-medium opacity-80 mb-1">New Arrival 🔥</div>
          <div className="font-bold">Levi's Mom Jeans</div>
          <div className="text-amber-300 font-bold text-lg">₱480</div>
          <div className="text-xs opacity-70 mt-1 line-through">₱1,400</div>
        </div>
      </div>
      <div className="absolute right-20 bottom-1/4 hidden xl:block animate-float" style={{ animationDelay: '1s' }}>
        <div className="glass rounded-2xl p-4 text-white w-44">
          <div className="text-xs font-medium opacity-80 mb-1">⭐ Just Sold</div>
          <div className="font-bold text-sm">Nike AF1 White</div>
          <div className="text-teal-300 font-semibold">₱850</div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6 animate-fade-in">
            <Sparkles size={14} className="text-amber-300" />
            <span>New arrivals every week — authentic brands, presyo mura!</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-slide-up">
            Pre-Loved Fashion,
            <br />
            <span className="text-amber-300">Premium Style.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Discover ukay-ukay treasures from top brands — Zara, Levi's, Nike, Uniqlo and more.
            Up to <span className="text-amber-300 font-semibold">80% off</span> original prices, delivered to your door anywhere in the Philippines.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/shop" id="hero-shop-btn" className="btn-primary text-base px-8 py-4 shadow-2xl">
              Shop Now <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl transition-all duration-200 text-base">
              Our Story
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            {[
              { value: '2,400+', label: 'Happy Customers' },
              { value: '500+', label: 'Items in Stock' },
              { value: '80%', label: 'Avg Savings' },
              { value: '4.9★', label: 'Customer Rating' },
            ].map(({ value, label }) => (
              <div key={label} className="text-white">
                <div className="text-2xl font-display font-bold text-amber-300">{value}</div>
                <div className="text-sm text-white/70">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scrolling tag ribbon */}
      <div className="absolute bottom-0 left-0 right-0 bg-dark-900/50 backdrop-blur-sm border-t border-white/10 py-3 overflow-hidden">
        <div className="flex gap-8 animate-shimmer whitespace-nowrap">
          {['Zara', "Levi's", 'Nike', 'H&M', 'Uniqlo', 'Mango', 'Pull&Bear', 'Champion', 'Free People', 'Topshop',
            'Forever 21', 'Steve Madden', 'Gap', 'Banana Republic', 'Bench', "Carter's", "OshKosh"].map((brand) => (
            <span key={brand} className="inline-flex items-center gap-2 text-white/60 text-sm font-medium">
              <Tag size={12} className="text-amber-400" />
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

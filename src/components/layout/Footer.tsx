import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Heart, Globe, Send, MessageCircle } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 dark:bg-dark-950 text-dark-300">
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-brand-700 to-amber-600 py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
            Get the Best Ukay Finds First
          </h2>
          <p className="text-brand-100 mb-6">
            Subscribe and get exclusive deals, new arrivals, and thrift tips straight to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              id="newsletter-email"
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-brand-100 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              id="newsletter-submit"
              type="submit"
              className="px-6 py-3 bg-white text-brand-700 font-semibold rounded-xl hover:bg-brand-50 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-600 to-amber-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">U</span>
              </div>
              <div>
                <div className="font-display font-bold text-white text-lg">
                  Ukay <span className="text-brand-400">Republic</span>
                </div>
                <div className="text-[10px] text-dark-500 tracking-widest uppercase">Philippines</div>
              </div>
            </Link>
            <p className="text-sm text-dark-400 leading-relaxed mb-5">
              Your trusted destination for pre-loved fashion finds in the Philippines. Quality thrift, premium style.
            </p>
            <div className="flex gap-3">
              {[
                { icon: MessageCircle, href: '#', label: 'Facebook' },
                { icon: Globe, href: '#', label: 'Website' },
                { icon: Send, href: '#', label: 'Telegram' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-dark-800 hover:bg-brand-600 rounded-lg flex items-center justify-center text-dark-400 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Shop</h3>
            <ul className="space-y-2.5 text-sm">
              {["Women's Tops", "Men's Shirts", 'Dresses', 'Pants & Jeans', 'Jackets', 'Bags & Accessories', 'Shoes', "Kids' Clothing"].map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="hover:text-brand-400 transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Information</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/about', label: 'About Us' },
                { to: '#', label: 'How It Works' },
                { to: '#', label: 'Size Guide' },
                { to: '#', label: 'Shipping Policy' },
                { to: '#', label: 'Returns & Exchanges' },
                { to: '#', label: 'Sell With Us' },
                { to: '#', label: 'FAQ' },
              ].map(({ to, label }) => (
                <li key={label}>
                  <Link to={to} className="hover:text-brand-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-brand-500 mt-0.5 flex-shrink-0" />
                <span>Ukay Republic PH, Marikina City, Metro Manila, Philippines</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-brand-500 flex-shrink-0" />
                <span>0917-UKAY-REP</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-brand-500 flex-shrink-0" />
                <span>hello@ukayrepublic.ph</span>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-xs text-dark-500 mb-2">We accept:</p>
              <div className="flex flex-wrap gap-2">
                {['GCash', 'Maya', 'COD', 'Bank Transfer'].map((method) => (
                  <span key={method} className="px-2.5 py-1 bg-dark-800 border border-dark-700 text-dark-300 text-xs rounded-lg">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-800 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-dark-500">
          <span>© {year} Ukay Republic PH. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Made with <Heart size={12} className="text-rose-500 fill-rose-500" /> in the Philippines
          </span>
          <div className="flex gap-4">
            <Link to="#" className="hover:text-dark-300 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-dark-300 transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

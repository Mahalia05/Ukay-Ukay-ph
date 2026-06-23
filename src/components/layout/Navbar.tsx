import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ShoppingBag, Heart, Search, Sun, Moon, Menu, X, MapPin, Phone,
} from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useThemeStore } from '../../store/themeStore';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const cartCount = useCartStore((s) => s.getTotalItems());
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const openCart = useCartStore((s) => s.openCart);
  const { isDark, toggle } = useThemeStore();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="bg-brand-700 dark:bg-brand-900 text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Phone size={12} /> 0917-UKAY-REP</span>
            <span className="flex items-center gap-1"><MapPin size={12} /> Metro Manila, PH</span>
          </div>
          <span className="hidden sm:block font-medium">🎉 Free Shipping on orders ₱999+</span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-dark-900/95 backdrop-blur-md shadow-md'
          : 'bg-white dark:bg-dark-900'
      } border-b border-dark-200 dark:border-dark-700`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-600 to-amber-500 rounded-xl flex items-center justify-center shadow-brand group-hover:scale-105 transition-transform duration-200">
                <span className="text-white font-display font-bold text-lg">U</span>
              </div>
              <div className="leading-tight">
                <div className="font-display font-bold text-lg text-dark-900 dark:text-white">
                  Ukay <span className="text-brand-600">Republic</span>
                </div>
                <div className="text-[10px] text-dark-400 dark:text-dark-500 -mt-1 font-medium tracking-widest uppercase">Philippines</div>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `nav-link pb-1 ${isActive ? 'text-brand-600 dark:text-brand-400 after:w-full' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Action Icons */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button
                id="navbar-search-btn"
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-xl text-dark-500 dark:text-dark-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-dark-800 transition-all duration-200"
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              {/* Theme toggle */}
              <button
                id="theme-toggle-btn"
                onClick={toggle}
                className="p-2 rounded-xl text-dark-500 dark:text-dark-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-dark-800 transition-all duration-200"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* Wishlist */}
              <Link
                id="navbar-wishlist-btn"
                to="/wishlist"
                className="relative p-2 rounded-xl text-dark-500 dark:text-dark-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-dark-800 transition-all duration-200"
                aria-label="Wishlist"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce-gentle">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                id="navbar-cart-btn"
                onClick={openCart}
                className="relative p-2 rounded-xl text-dark-500 dark:text-dark-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-dark-800 transition-all duration-200"
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce-gentle">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </button>

              {/* Mobile menu */}
              <button
                id="mobile-menu-btn"
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded-xl text-dark-500 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800 transition-all duration-200"
                aria-label="Menu"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar (expandable) */}
        {searchOpen && (
          <div className="border-t border-dark-100 dark:border-dark-700 px-4 py-3 animate-slide-down">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
              <input
                id="navbar-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for jeans, blouse, Zara, Nike..."
                className="input flex-1"
                autoFocus
              />
              <button type="submit" className="btn-primary px-4 py-2.5">
                <Search size={18} />
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-dark-100 dark:border-dark-700 bg-white dark:bg-dark-900 animate-slide-down">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-3 px-4 rounded-xl font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400'
                        : 'text-dark-700 dark:text-dark-300 hover:bg-dark-50 dark:hover:bg-dark-800'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

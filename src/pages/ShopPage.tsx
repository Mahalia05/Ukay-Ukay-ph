import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search, X, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import { products, categories } from '../data/products';
import type { ProductCategory, ProductCondition, FilterState } from '../types';

const CONDITIONS: ProductCondition[] = ['Like New', 'Excellent', 'Good', 'Fair'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
] as const;

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '');

  const [filters, setFilters] = useState<FilterState>({
    categories: searchParams.get('category') ? [searchParams.get('category') as ProductCategory] : [],
    conditions: [],
    sizes: [],
    priceMin: 0,
    priceMax: 2000,
    sortBy: (searchParams.get('sort') as FilterState['sortBy']) || 'newest',
  });

  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('category');
    const sort = searchParams.get('sort');
    if (q) setSearchInput(q);
    if (cat) setFilters(f => ({ ...f, categories: [cat as ProductCategory] }));
    if (sort) setFilters(f => ({ ...f, sortBy: sort as FilterState['sortBy'] }));
  }, [searchParams]);

  const toggleCategory = (cat: ProductCategory) => {
    setFilters((f) => ({
      ...f,
      categories: f.categories.includes(cat)
        ? f.categories.filter((c) => c !== cat)
        : [...f.categories, cat],
    }));
  };

  const toggleCondition = (cond: ProductCondition) => {
    setFilters((f) => ({
      ...f,
      conditions: f.conditions.includes(cond)
        ? f.conditions.filter((c) => c !== cond)
        : [...f.conditions, cond],
    }));
  };

  const clearFilters = () => {
    setFilters({ categories: [], conditions: [], sizes: [], priceMin: 0, priceMax: 2000, sortBy: 'newest' });
    setSearchInput('');
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (searchInput.trim()) {
      const q = searchInput.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (filters.categories.length > 0) {
      list = list.filter((p) => filters.categories.includes(p.category));
    }
    if (filters.conditions.length > 0) {
      list = list.filter((p) => filters.conditions.includes(p.condition));
    }
    list = list.filter((p) => p.price >= filters.priceMin && p.price <= filters.priceMax);
    switch (filters.sortBy) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'popular': list.sort((a, b) => b.soldCount - a.soldCount); break;
      default: list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    }
    return list;
  }, [filters, searchInput]);

  const hasActiveFilters = filters.categories.length > 0 || filters.conditions.length > 0 || searchInput;

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-3">Search</h3>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
          <input
            id="shop-search-input"
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Brand, item, style..."
            className="input pl-9"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-3">Category</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.name} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(cat.name)}
                  onChange={() => toggleCategory(cat.name)}
                  className="w-4 h-4 rounded border-dark-300 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-dark-700 dark:text-dark-300 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {cat.icon} {cat.name}
                </span>
              </div>
              <span className="text-xs text-dark-400">{cat.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div>
        <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-3">Condition</h3>
        <div className="space-y-2">
          {CONDITIONS.map((cond) => (
            <label key={cond} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.conditions.includes(cond)}
                onChange={() => toggleCondition(cond)}
                className="w-4 h-4 rounded border-dark-300 text-brand-600 focus:ring-brand-500"
              />
              <span className="text-sm text-dark-700 dark:text-dark-300 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {cond}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-3">
          Price Range: ₱{filters.priceMin} – ₱{filters.priceMax === 2000 ? '2,000+' : filters.priceMax.toLocaleString()}
        </h3>
        <input
          type="range"
          min={0}
          max={2000}
          step={50}
          value={filters.priceMax}
          onChange={(e) => setFilters((f) => ({ ...f, priceMax: Number(e.target.value) }))}
          className="w-full accent-brand-600"
        />
      </div>

      {/* Clear */}
      {hasActiveFilters && (
        <button onClick={clearFilters} className="w-full btn-outline text-sm py-2.5">
          <X size={14} /> Clear Filters
        </button>
      )}
    </div>
  );

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="section-title mb-2">Shop All Items</h1>
        <p className="section-subtitle">
          {filtered.length} pre-loved finds waiting for a new home
        </p>
      </div>

      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="card p-6 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-dark-900 dark:text-dark-50">Filters</h2>
              {hasActiveFilters && (
                <button onClick={clearFilters} className="text-xs text-brand-600 dark:text-brand-400 hover:underline">
                  Clear all
                </button>
              )}
            </div>
            <FilterPanel />
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
            <button
              id="mobile-filter-btn"
              onClick={() => setFiltersOpen(true)}
              className="lg:hidden btn-secondary text-sm py-2 px-4 gap-2"
            >
              <SlidersHorizontal size={16} /> Filters
              {hasActiveFilters && <span className="badge bg-brand-600 text-white">!</span>}
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <span className="text-sm text-dark-500 hidden sm:block">{filtered.length} results</span>
              <div className="relative">
                <select
                  id="sort-select"
                  value={filters.sortBy}
                  onChange={(e) => setFilters((f) => ({ ...f, sortBy: e.target.value as FilterState['sortBy'] }))}
                  className="appearance-none input py-2.5 pl-4 pr-9 text-sm cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Active filters chips */}
          {(filters.categories.length > 0 || filters.conditions.length > 0) && (
            <div className="flex flex-wrap gap-2 mb-4">
              {filters.categories.map((c) => (
                <button
                  key={c}
                  onClick={() => toggleCategory(c)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 text-xs font-medium rounded-full hover:bg-brand-200 dark:hover:bg-brand-900/50 transition-colors"
                >
                  {c} <X size={12} />
                </button>
              ))}
              {filters.conditions.map((c) => (
                <button
                  key={c}
                  onClick={() => toggleCondition(c)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 text-xs font-medium rounded-full hover:bg-teal-200 transition-colors"
                >
                  {c} <X size={12} />
                </button>
              ))}
            </div>
          )}

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-display text-xl font-bold text-dark-900 dark:text-dark-50 mb-2">No items found</h3>
              <p className="text-dark-400 mb-6">Try adjusting your filters or search term.</p>
              <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 animate-fade-in">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {filtersOpen && (
        <>
          <div className="fixed inset-0 z-50 bg-dark-900/60 backdrop-blur-sm" onClick={() => setFiltersOpen(false)} />
          <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-dark-900 rounded-t-3xl p-6 max-h-[85vh] overflow-y-auto animate-slide-up shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-lg text-dark-900 dark:text-dark-50">Filters</h2>
              <button onClick={() => setFiltersOpen(false)} className="p-2 rounded-xl hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors">
                <X size={20} />
              </button>
            </div>
            <FilterPanel />
            <button onClick={() => setFiltersOpen(false)} className="btn-primary w-full mt-6">
              Show {filtered.length} Results
            </button>
          </div>
        </>
      )}
    </main>
  );
}

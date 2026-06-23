import { Link } from 'react-router-dom';
import { Truck, RefreshCcw, ShieldCheck, Star } from 'lucide-react';

export default function WhyUkay() {
  const perks = [
    {
      icon: ShieldCheck,
      color: 'text-teal-600 dark:text-teal-400',
      bg: 'bg-teal-50 dark:bg-teal-900/20',
      title: 'Authenticity Guaranteed',
      desc: 'Every item is inspected and authenticated before listing. We verify brands and quality so you shop with confidence.',
    },
    {
      icon: Truck,
      color: 'text-brand-600 dark:text-brand-400',
      bg: 'bg-brand-50 dark:bg-brand-900/20',
      title: 'Nationwide Delivery',
      desc: 'We ship anywhere in the Philippines via trusted couriers. Free shipping on orders ₱999 and above.',
    },
    {
      icon: RefreshCcw,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-900/20',
      title: 'Easy Returns',
      desc: 'Not satisfied? Return within 7 days for a full refund or exchange. No questions asked.',
    },
    {
      icon: Star,
      color: 'text-rose-500 dark:text-rose-400',
      bg: 'bg-rose-50 dark:bg-rose-900/20',
      title: 'Curated Finds',
      desc: 'Our team hand-picks only the best ukay items — so you spend less time hunting and more time styling.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-50 dark:bg-dark-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-teal-600 dark:text-teal-400 font-semibold text-sm uppercase tracking-widest mb-2 block">Why Choose Us</span>
          <h2 className="section-title">Shop Smarter, Style Better</h2>
          <p className="section-subtitle mt-3 max-w-xl mx-auto">
            Ukay Republic PH is your go-to for curated pre-loved fashion with a premium shopping experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {perks.map(({ icon: Icon, color, bg, title, desc }) => (
            <div key={title} className="card p-6 hover:-translate-y-1 transition-transform duration-300">
              <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                <Icon size={24} className={color} />
              </div>
              <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-2">{title}</h3>
              <p className="text-sm text-dark-500 dark:text-dark-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Trisha M.',
              location: 'Quezon City',
              review: "Nakakuha ako ng Levi's jeans na almost brand new for only ₱480! Talagang sulit. Mag-ooorder ulit ako!",
              rating: 5,
              avatar: 'TM',
            },
            {
              name: 'Kuya Franz',
              location: 'Cebu City',
              review: 'Got a Lacoste polo that looks perfect. Delivery was fast and packaging was great. 10/10 would recommend.',
              rating: 5,
              avatar: 'KF',
            },
            {
              name: 'Angel S.',
              location: 'Davao City',
              review: 'Ayos yung ukay finds dito, linis ng items at authentic lahat. Subok na ang Ukay Republic! ❤️',
              rating: 5,
              avatar: 'AS',
            },
          ].map(({ name, location, review, rating, avatar }) => (
            <div key={name} className="card p-6">
              <div className="flex gap-0.5 mb-3">
                {[...Array(rating)].map((_, i) => (
                  <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-dark-600 dark:text-dark-300 italic leading-relaxed mb-4">"{review}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 rounded-full flex items-center justify-center font-bold text-sm">
                  {avatar}
                </div>
                <div>
                  <div className="font-semibold text-dark-900 dark:text-dark-50 text-sm">{name}</div>
                  <div className="text-xs text-dark-400">{location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <Link to="/shop" className="btn-teal text-base px-10 py-4">
            Explore All Items
          </Link>
        </div>
      </div>
    </section>
  );
}

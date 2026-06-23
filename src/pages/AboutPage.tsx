import { Link } from 'react-router-dom';
import { Heart, Recycle, Users, Leaf, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-gradient-to-br from-dark-900 via-brand-900 to-dark-900">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1400&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div className="absolute inset-0 bg-dark-900/60" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center">
          <span className="text-brand-400 font-semibold text-sm uppercase tracking-widest block mb-4">Our Story</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            The Heart Behind<br /><span className="text-amber-300">Ukay Republic PH</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            We believe great style shouldn't cost a fortune — or the planet. Founded by thrift-lovers in Manila, we're on a mission to make pre-loved fashion accessible to every Filipino.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-teal-600 dark:text-teal-400 font-semibold text-sm uppercase tracking-widest mb-2 block">Our Mission</span>
            <h2 className="section-title mb-5">Thrift the Change</h2>
            <div className="space-y-4 text-dark-600 dark:text-dark-400 leading-relaxed">
              <p>
                Ukay Republic PH started in 2020 when three friends — tired of paying department store prices — began sourcing the best pre-loved clothes from ukay-ukay bales and selling them online.
              </p>
              <p>
                What began as a weekend side hustle on Facebook Marketplace grew into a full online store, trusted by thousands of Filipinos across the archipelago.
              </p>
              <p>
                Today, we curate over 500 items monthly, ensuring every piece we list is clean, authentic, and honestly described. No surprises. Just great finds.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl overflow-hidden aspect-square shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80"
                alt="Ukay fashion finds"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 glass dark:glass-dark rounded-2xl p-4 shadow-lg">
              <div className="text-2xl font-display font-bold text-white">2,400+</div>
              <div className="text-sm text-white/80">Happy Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-dark-50 dark:bg-dark-950">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20', title: 'Passion for Fashion', desc: 'We live and breathe style — thrift style. Every item is picked with love.' },
              { icon: Recycle, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', title: 'Sustainability', desc: 'Each purchase extends the life of a garment and reduces textile waste.' },
              { icon: Users, color: 'text-brand-600', bg: 'bg-brand-50 dark:bg-brand-900/20', title: 'Community', desc: 'We support local thrift communities and source from small Filipino sellers.' },
              { icon: Leaf, color: 'text-teal-600', bg: 'bg-teal-50 dark:bg-teal-900/20', title: 'Eco-Conscious', desc: 'From recycled packaging to carbon-neutral shipping goals — we care for Mother Earth.' },
            ].map(({ icon: Icon, color, bg, title, desc }) => (
              <div key={title} className="card p-6 text-center hover:-translate-y-1 transition-transform">
                <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={28} className={color} />
                </div>
                <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-2">{title}</h3>
                <p className="text-sm text-dark-500 dark:text-dark-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <h2 className="section-title mb-4">Ready to Find Your Next Treasure?</h2>
        <p className="section-subtitle mb-8 max-w-lg mx-auto">
          Join thousands of Filipinos who shop smart, style great, and save big with Ukay Republic PH.
        </p>
        <Link to="/shop" className="btn-primary text-base px-10 py-4">
          Browse the Shop <ArrowRight size={20} />
        </Link>
      </section>
    </main>
  );
}

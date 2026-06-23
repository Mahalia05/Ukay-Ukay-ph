import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Home, MessageCircle } from 'lucide-react';

export default function OrderConfirmationPage() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId') || 'UKR-000000';
  const total = searchParams.get('total') || '0';

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16 page-enter">
      <div className="max-w-xl w-full text-center">
        {/* Success Icon */}
        <div className="relative mx-auto w-24 h-24 mb-6">
          <div className="absolute inset-0 bg-emerald-100 dark:bg-emerald-900/30 rounded-full animate-pulse-soft" />
          <div className="relative w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg">
            <CheckCircle size={48} className="text-white" />
          </div>
        </div>

        <h1 className="font-display text-4xl font-bold text-dark-900 dark:text-dark-50 mb-2">
          Order Placed! 🎉
        </h1>
        <p className="text-dark-500 dark:text-dark-400 text-lg mb-8">
          Salamat sa iyong order! We'll process it right away.
        </p>

        {/* Order Card */}
        <div className="card p-6 mb-8 text-left space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-dark-100 dark:border-dark-700">
            <div>
              <p className="text-sm text-dark-400">Order Number</p>
              <p className="font-display font-bold text-xl text-brand-600 dark:text-brand-400">{orderId}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-dark-400">Total Paid</p>
              <p className="font-display font-bold text-xl text-dark-900 dark:text-dark-50">₱{Number(total).toLocaleString()}</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-4">
            {[
              { icon: CheckCircle, label: 'Order Confirmed', desc: 'Your order has been received', done: true },
              { icon: Package, label: 'Processing', desc: 'We are preparing your items (1-2 days)', done: false },
              { icon: Truck, label: 'Out for Delivery', desc: 'En route to your address (2-5 days)', done: false },
              { icon: Home, label: 'Delivered', desc: 'Enjoy your ukay finds!', done: false },
            ].map(({ icon: Icon, label, desc, done }, idx) => (
              <div key={label} className="flex gap-4">
                <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
                  done ? 'bg-emerald-500 text-white' : 'bg-dark-100 dark:bg-dark-700 text-dark-400 dark:text-dark-500'
                }`}>
                  <Icon size={18} />
                </div>
                <div className={idx < 3 ? 'border-l-2 border-dark-100 dark:border-dark-700 ml-0 pl-4 pb-4 w-full -mt-1 pt-1' : 'w-full'}>
                  <p className={`font-semibold text-sm ${done ? 'text-emerald-600 dark:text-emerald-400' : 'text-dark-700 dark:text-dark-300'}`}>{label}</p>
                  <p className="text-xs text-dark-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800 rounded-2xl p-5 mb-8 text-sm text-brand-800 dark:text-brand-300 text-left">
          <p className="font-semibold mb-1">📱 What's next?</p>
          <p>We'll send order updates via SMS or Messenger. If you paid via GCash/Maya, screenshot proof of payment and send to our Facebook page: <strong>@UkayRepublicPH</strong></p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/shop" id="continue-shopping-btn" className="btn-primary">
            Continue Shopping
          </Link>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center gap-2"
          >
            <MessageCircle size={18} /> Message Us
          </a>
        </div>
      </div>
    </main>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, CreditCard, Smartphone, Banknote, Building2 } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import type { PaymentMethod, ShippingAddress } from '../types';

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: React.ElementType; desc: string }[] = [
  { id: 'GCash', label: 'GCash', icon: Smartphone, desc: 'Pay via GCash mobile wallet' },
  { id: 'Maya', label: 'Maya', icon: CreditCard, desc: 'Pay via Maya digital wallet' },
  { id: 'COD', label: 'Cash on Delivery', icon: Banknote, desc: 'Pay when your order arrives' },
  { id: 'Bank Transfer', label: 'Bank Transfer', icon: Building2, desc: 'BDO, BPI, UnionBank' },
];

const PH_PROVINCES = [
  'Metro Manila', 'Cebu', 'Davao del Sur', 'Laguna', 'Cavite', 'Bulacan', 'Rizal',
  'Pampanga', 'Batangas', 'Quezon', 'Iloilo', 'Negros Occidental', 'Pangasinan',
  'Leyte', 'Zamboanga del Sur', 'Albay', 'Misamis Oriental',
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, getSubtotal, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('GCash');
  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState<ShippingAddress>({
    fullName: '', phone: '', addressLine1: '', addressLine2: '', barangay: '', city: '', province: 'Metro Manila', zipCode: '',
  });
  const [errors, setErrors] = useState<Partial<ShippingAddress>>({});

  const subtotal = getSubtotal();
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;

  const validate = () => {
    const e: Partial<ShippingAddress> = {};
    if (!form.fullName.trim()) e.fullName = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (!form.addressLine1.trim()) e.addressLine1 = 'Required';
    if (!form.barangay.trim()) e.barangay = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!form.zipCode.trim()) e.zipCode = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validate()) return;
    const orderId = `UKR-${Date.now().toString().slice(-6)}`;
    clearCart();
    navigate(`/order-confirmation?orderId=${orderId}&total=${total}`);
  };

  const Field = ({ name, label, placeholder, required }: { name: keyof ShippingAddress; label: string; placeholder?: string; required?: boolean }) => (
    <div>
      <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <input
        id={`field-${name}`}
        type="text"
        value={form[name]}
        onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
        placeholder={placeholder}
        className={`input ${errors[name] ? 'border-rose-400 focus:ring-rose-400' : ''}`}
      />
      {errors[name] && <p className="mt-1 text-xs text-rose-500">{errors[name]}</p>}
    </div>
  );

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 py-24">
        <div className="text-6xl">🛍️</div>
        <h1 className="font-display text-2xl font-bold text-dark-900 dark:text-dark-50">Your bag is empty</h1>
        <Link to="/shop" className="btn-primary">Shop Now</Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto page-enter">
      <Link to="/shop" className="inline-flex items-center gap-2 text-dark-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors mb-8 text-sm">
        <ArrowLeft size={16} /> Continue Shopping
      </Link>

      <h1 className="section-title mb-8">Checkout</h1>

      {/* Progress */}
      <div className="flex items-center gap-3 mb-10">
        {[1, 2].map((s) => (
          <div key={s} className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
              step >= s ? 'bg-brand-600 text-white' : 'bg-dark-200 dark:bg-dark-700 text-dark-400 dark:text-dark-500'
            }`}>
              {step > s ? <Check size={14} /> : s}
            </div>
            <span className={`text-sm font-medium ${step >= s ? 'text-dark-900 dark:text-dark-50' : 'text-dark-400'}`}>
              {s === 1 ? 'Delivery Info' : 'Payment'}
            </span>
            {s < 2 && <div className={`flex-1 h-0.5 w-16 ${step > s ? 'bg-brand-600' : 'bg-dark-200 dark:bg-dark-700'}`} />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          {step === 1 && (
            <div className="card p-6 space-y-5 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-dark-900 dark:text-dark-50">Delivery Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field name="fullName" label="Full Name" placeholder="Juan dela Cruz" required />
                <Field name="phone" label="Phone Number" placeholder="09XX-XXX-XXXX" required />
              </div>
              <Field name="addressLine1" label="Address Line 1" placeholder="House/Unit No., Street Name" required />
              <Field name="addressLine2" label="Address Line 2" placeholder="Subdivision, Landmark (optional)" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field name="barangay" label="Barangay" placeholder="Barangay" required />
                <Field name="city" label="City / Municipality" placeholder="City" required />
                <Field name="zipCode" label="ZIP Code" placeholder="1234" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Province / Region <span className="text-rose-500">*</span></label>
                <select
                  id="field-province"
                  value={form.province}
                  onChange={(e) => setForm((f) => ({ ...f, province: e.target.value }))}
                  className="input"
                >
                  {PH_PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <button
                id="continue-to-payment-btn"
                onClick={() => { if (validate()) setStep(2); }}
                className="btn-primary w-full justify-center py-4"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="card p-6 space-y-5 animate-fade-in">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-xl text-dark-900 dark:text-dark-50">Payment Method</h2>
                <button onClick={() => setStep(1)} className="text-sm text-brand-600 dark:text-brand-400 hover:underline">
                  ← Edit Address
                </button>
              </div>
              <div className="space-y-3">
                {PAYMENT_METHODS.map(({ id, label, icon: Icon, desc }) => (
                  <label
                    key={id}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === id
                        ? 'border-brand-600 bg-brand-50 dark:bg-brand-900/20'
                        : 'border-dark-200 dark:border-dark-600 hover:border-dark-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={id}
                      checked={paymentMethod === id}
                      onChange={() => setPaymentMethod(id)}
                      className="accent-brand-600"
                    />
                    <div className={`p-2 rounded-lg ${paymentMethod === id ? 'bg-brand-100 dark:bg-brand-900/30' : 'bg-dark-100 dark:bg-dark-700'}`}>
                      <Icon size={20} className={paymentMethod === id ? 'text-brand-600 dark:text-brand-400' : 'text-dark-500'} />
                    </div>
                    <div>
                      <div className="font-semibold text-dark-900 dark:text-dark-50">{label}</div>
                      <div className="text-xs text-dark-400">{desc}</div>
                    </div>
                    {paymentMethod === id && <Check size={18} className="ml-auto text-brand-600 dark:text-brand-400" />}
                  </label>
                ))}
              </div>

              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-xl p-4 text-sm text-amber-800 dark:text-amber-300">
                {paymentMethod === 'GCash' && '📱 GCash: 0917-UKAY-REP — Send payment after placing your order. Include your order number.'}
                {paymentMethod === 'Maya' && '💳 Maya: Send to 0917-UKAY-REP via Maya. Include your order number in the note.'}
                {paymentMethod === 'COD' && '💰 Pay cash to the courier upon delivery. Keep the exact amount ready.'}
                {paymentMethod === 'Bank Transfer' && '🏦 BDO: 1234-5678-9012 — Ukay Republic PH. Send screenshot to our FB page.'}
              </div>

              <button
                id="place-order-btn"
                onClick={handlePlaceOrder}
                className="btn-primary w-full justify-center py-4 text-base"
              >
                Place Order — ₱{total.toLocaleString()}
              </button>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="card p-6 h-fit sticky top-24 space-y-4">
          <h2 className="font-display font-bold text-lg text-dark-900 dark:text-dark-50">Order Summary</h2>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {items.map((item) => (
              <div key={`${item.product.id}-${item.size}`} className="flex gap-3">
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-dark-100 dark:bg-dark-700">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-dark-900 dark:text-dark-50 line-clamp-1">{item.product.name}</p>
                  <p className="text-xs text-dark-400">Size: {item.size} · Qty: {item.quantity}</p>
                  <p className="text-sm font-bold text-dark-900 dark:text-dark-50 mt-0.5">
                    ₱{(item.product.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-dark-100 dark:border-dark-700 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-dark-600 dark:text-dark-400">
              <span>Subtotal</span><span>₱{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-dark-600 dark:text-dark-400">
              <span>Shipping</span>
              {shipping === 0 ? <span className="text-emerald-600 font-semibold">FREE</span> : <span>₱{shipping}</span>}
            </div>
            <div className="flex justify-between font-bold text-dark-900 dark:text-dark-50 pt-2 border-t border-dark-100 dark:border-dark-700">
              <span>Total</span><span>₱{total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

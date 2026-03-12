import { useState } from 'react';
import { useCheckout } from '../context/CheckoutContext';

export default function PaymentScreen() {
  const { cart, shippingAddress, subtotal, grandTotal, setStep } = useCheckout();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');

  const handlePay = async () => {
    setIsProcessing(true);
    await new Promise(r => setTimeout(r, 2000));
    setStep(4);
  };

  const paymentOptions = [
    { id: 'upi', label: 'UPI', icon: '📱', sub: 'GPay, PhonePe, Paytm' },
    { id: 'card', label: 'Credit / Debit Card', icon: '💳', sub: 'Visa, Mastercard, RuPay' },
    { id: 'netbanking', label: 'Net Banking', icon: '🏦', sub: 'All major banks' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 40, maxWidth: 900, margin: '0 auto' }}
      className="lg:grid-cols-[1fr_320px]"
    >
      <div>
        <div style={{ marginBottom: 40 }} className="animate-fade-up">
          <span className="eco-label">Step 3 of 3</span>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 500, color: '#1a1a1a' }}>
            Payment Method
          </h2>
          <p style={{ fontSize: '0.75rem', color: '#8c7a6a', fontFamily: 'Jost, sans-serif', marginTop: 4 }}>
            Choose how you'd like to complete your purchase
          </p>
        </div>
        <div className="animate-fade-up delay-100 eco-card" style={{ padding: 20, marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span className="eco-label">Delivering to</span>
              <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.85rem', color: '#1a1a1a' }}>
                <strong>{shippingAddress?.fullName}</strong> · {shippingAddress?.city}, {shippingAddress?.state} - {shippingAddress?.pinCode}
              </p>
              <p style={{ fontSize: '0.75rem', color: '#8c7a6a', fontFamily: 'Jost, sans-serif' }}>
                {shippingAddress?.phone} · {shippingAddress?.email}
              </p>
            </div>
            <button
              onClick={() => setStep(2)}
              style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#2d7d2d', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Jost, sans-serif', textDecoration: 'underline' }}
            >
              Edit
            </button>
          </div>
        </div>
        <div className="animate-fade-up delay-200">
          {paymentOptions.map(opt => (
            <div
              key={opt.id}
              onClick={() => setPaymentMethod(opt.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: 20, cursor: 'pointer', marginBottom: 12,
                border: `1px solid ${paymentMethod === opt.id ? '#2d7d2d' : '#e8e0d5'}`,
                background: paymentMethod === opt.id ? '#f5faf5' : 'white',
                transition: 'all 0.2s',
              }}
            >
              <div style={{
                width: 20, height: 20, borderRadius: '50%',
                border: `2px solid ${paymentMethod === opt.id ? '#2d7d2d' : '#c5b8a8'}`,
                background: paymentMethod === opt.id ? '#2d7d2d' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, transition: 'all 0.2s',
              }}>
                {paymentMethod === opt.id && (
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'white' }} />
                )}
              </div>
              <span style={{ fontSize: '1.2rem' }}>{opt.icon}</span>
              <div>
                <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.85rem', fontWeight: 500, color: '#1a1a1a' }}>
                  {opt.label}
                </p>
                <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.7rem', color: '#8c7a6a' }}>
                  {opt.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
        {paymentMethod === 'upi' && (
          <div className="animate-scale-in eco-card" style={{ padding: 24, marginTop: 4 }}>
            <label className="eco-label">UPI ID</label>
            <input
              className="eco-input"
              placeholder="yourname@upi"
              style={{ marginTop: 4 }}
            />
            <p style={{ fontSize: '0.68rem', color: '#b0a090', marginTop: 8, fontFamily: 'Jost, sans-serif' }}>
              This is a simulated checkout — no real payment will be processed.
            </p>
          </div>
        )}

        <div style={{ display: 'flex', gap: 16, marginTop: 32, flexWrap: 'wrap' }} className="animate-fade-up delay-300">
          <button className="eco-btn-outline" onClick={() => setStep(2)}>
            ← Back
          </button>
          <button
            className="eco-btn"
            onClick={handlePay}
            disabled={isProcessing}
            style={{ opacity: isProcessing ? 0.7 : 1, minWidth: 200, position: 'relative' }}
          >
            {isProcessing ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <svg width="16" height="16" viewBox="0 0 16 16" style={{ animation: 'spin 0.8s linear infinite' }}>
                  <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
                  <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />
                  <path d="M8 2a6 6 0 0 1 6 6" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
                </svg>
                Processing...
              </span>
            ) : (
              `Pay ₹${grandTotal.toLocaleString('en-IN')} Securely 🔒`
            )}
          </button>
        </div>
      </div>
      <div className="animate-fade-up delay-200">
        <div className="eco-card" style={{ padding: 24, position: 'sticky', top: 100 }}>
          <span className="eco-label">Order Summary</span>

          <div style={{ marginTop: 16 }}>
            {cart.cartItems.map(item => (
              <div key={item.product_id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, paddingBottom: 12, borderBottom: '1px solid #f0ebe3' }}>
                <div style={{ flex: 1, marginRight: 8 }}>
                  <p style={{ fontSize: '0.78rem', fontFamily: 'Jost, sans-serif', color: '#1a1a1a', fontWeight: 400 }}>
                    {item.product_name}
                  </p>
                  <p style={{ fontSize: '0.7rem', color: '#b0a090', fontFamily: 'Jost, sans-serif' }}>
                    Qty: {item.quantity}
                  </p>
                </div>
                <p style={{ fontSize: '0.82rem', fontFamily: 'Jost, sans-serif', flexShrink: 0 }}>
                  ₹{(item.product_price * item.quantity).toLocaleString('en-IN')}
                </p>
              </div>
            ))}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: '0.78rem', color: '#6a5a4a', fontFamily: 'Jost, sans-serif' }}>Subtotal</span>
              <span style={{ fontSize: '0.78rem', fontFamily: 'Jost, sans-serif' }}>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontSize: '0.78rem', color: '#6a5a4a', fontFamily: 'Jost, sans-serif' }}>Shipping</span>
              <span style={{ fontSize: '0.78rem', fontFamily: 'Jost, sans-serif', color: '#2d7d2d' }}>
                {cart.shipping_fee === 0 ? 'Free' : `₹${cart.shipping_fee}`}
              </span>
            </div>

            <hr className="eco-divider" style={{ margin: '12px 0' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', fontWeight: 500 }}>Total</span>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 600 }}>
                ₹{grandTotal.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div style={{ marginTop: 20, padding: 12, background: '#f5f0e8', borderRadius: 2 }}>
            <p style={{ fontSize: '0.68rem', color: '#6a5a4a', fontFamily: 'Jost, sans-serif', textAlign: 'center', letterSpacing: '0.05em' }}>
              🌱 This order offsets 0.4kg of CO₂
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
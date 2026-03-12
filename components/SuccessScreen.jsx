import { useCheckout } from '../context/CheckoutContext';

export default function SuccessScreen() {
  const { cart, shippingAddress, grandTotal } = useCheckout();
  const orderId = `ECO-${Date.now().toString().slice(-6)}`;
  const eta = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric'
  });

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', padding: '40px 0' }}>
      <div className="animate-scale-in" style={{ marginBottom: 32 }}>
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ margin: '0 auto' }}>
          <circle className="check-circle" cx="40" cy="40" r="38" stroke="#2d7d2d" strokeWidth="1.5" fill="none" />
          <path className="check-mark" d="M24 40l12 12 20-22" stroke="#2d7d2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>

      <div className="animate-fade-up">
        <span className="eco-label" style={{ textAlign: 'center', display: 'block' }}>Order Confirmed</span>
        <h2 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '2.8rem', fontWeight: 400,
          color: '#1a1a1a', marginBottom: 8, lineHeight: 1.1
        }}>
          Thank you,<br />
          <em style={{ fontStyle: 'italic', color: '#2d7d2d' }}>{shippingAddress?.fullName?.split(' ')[0]}!</em>
        </h2>
        <p style={{ fontSize: '0.82rem', color: '#8c7a6a', fontFamily: 'Jost, sans-serif', marginTop: 12 }}>
          Your order has been placed. A confirmation has been sent to{' '}
          <strong style={{ color: '#1a1a1a' }}>{shippingAddress?.email}</strong>
        </p>
      </div>
      <div className="eco-card animate-fade-up delay-200" style={{ margin: '36px 0', padding: '28px 32px', textAlign: 'left' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
          <div>
            <span className="eco-label">Order ID</span>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 500 }}>{orderId}</p>
          </div>
          <div>
            <span className="eco-label">Expected Delivery</span>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 500 }}>{eta}</p>
          </div>
          <div>
            <span className="eco-label">Amount Paid</span>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 500 }}>₹{grandTotal.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <span className="eco-label">Shipping To</span>
            <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.82rem', color: '#3a2a1a' }}>
              {shippingAddress?.city}, {shippingAddress?.state}
            </p>
          </div>
        </div>

        <hr className="eco-divider" />

        <span className="eco-label" style={{ marginBottom: 16, display: 'block' }}>Your Items</span>
        {cart.cartItems.map(item => (
          <div key={item.product_id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: '1.1rem' }}>{item.product_id === 101 ? '🪥' : '🛍️'}</span>
              <div>
                <p style={{ fontSize: '0.8rem', fontFamily: 'Jost, sans-serif', color: '#1a1a1a' }}>
                  {item.product_name}
                </p>
                <p style={{ fontSize: '0.7rem', color: '#b0a090', fontFamily: 'Jost, sans-serif' }}>Qty: {item.quantity}</p>
              </div>
            </div>
            <p style={{ fontSize: '0.82rem', fontFamily: 'Jost, sans-serif' }}>
              ₹{(item.product_price * item.quantity).toLocaleString('en-IN')}
            </p>
          </div>
        ))}
      </div>
      <div className="animate-fade-up delay-300" style={{ padding: 24, background: '#f0f7f0', border: '1px solid #b3ddb3', marginBottom: 32 }}>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: '#1f5f1f', marginBottom: 8 }}>
          🌳 Your Environmental Impact
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 40 }}>
          {[
            { label: 'Trees Planted', value: '1' },
            { label: 'CO₂ Offset', value: '0.4 kg' },
            { label: 'Plastic Saved', value: '~50g' },
          ].map(({ label, value }) => (
            <div key={label}>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 600, color: '#2d7d2d' }}>{value}</p>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4ea04e', fontFamily: 'Jost, sans-serif' }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-fade-up delay-400">
        <a
          href="/"
          style={{
            display: 'inline-block',
            textDecoration: 'none',
          }}
        >
          <button className="eco-btn">
            Continue Shopping →
          </button>
        </a>
        <p style={{ marginTop: 16, fontSize: '0.7rem', color: '#b0a090', fontFamily: 'Jost, sans-serif', letterSpacing: '0.05em' }}>
          Have questions? Email us at care@ecoyaan.com
        </p>
      </div>
    </div>
  );
}
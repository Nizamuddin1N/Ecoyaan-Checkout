import { useCheckout } from '../context/CheckoutContext';

function CartItem({ item, onIncrease, onDecrease }) {
  return (
    <div className="animate-fade-up" style={{
      display: 'flex', gap: 20, padding: '24px 0',
      borderBottom: '1px solid #f0ebe3',
    }}>
      <div style={{
        width: 80, height: 80, flexShrink: 0,
        background: '#f5f0e8', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ fontSize: '2rem' }}>
          {item.product_id === 101 ? '🪥' : '🛍️'}
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <h3 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '1.05rem', fontWeight: 500,
          color: '#1a1a1a', marginBottom: 4,
        }}>
          {item.product_name}
        </h3>
        <p style={{ fontSize: '0.75rem', color: '#8c7a6a', fontFamily: 'Jost, sans-serif', marginBottom: 12 }}>
          {item.description}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={() => onDecrease(item.product_id)}
              style={{
                width: 28, height: 28, border: '1px solid #c5b8a8',
                background: 'transparent', cursor: 'pointer',
                fontFamily: 'Jost, sans-serif', fontSize: '1rem',
                color: '#5a4a3a', lineHeight: 1, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { e.target.style.borderColor = '#2d7d2d'; e.target.style.color = '#2d7d2d'; }}
              onMouseLeave={e => { e.target.style.borderColor = '#c5b8a8'; e.target.style.color = '#5a4a3a'; }}
            >
              −
            </button>
            <span style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.85rem', minWidth: 16, textAlign: 'center' }}>
              {item.quantity}
            </span>
            <button
              onClick={() => onIncrease(item.product_id)}
              style={{
                width: 28, height: 28, border: '1px solid #c5b8a8',
                background: 'transparent', cursor: 'pointer',
                fontFamily: 'Jost, sans-serif', fontSize: '1rem',
                color: '#5a4a3a', lineHeight: 1, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { e.target.style.borderColor = '#2d7d2d'; e.target.style.color = '#2d7d2d'; }}
              onMouseLeave={e => { e.target.style.borderColor = '#c5b8a8'; e.target.style.color = '#5a4a3a'; }}
            >
              +
            </button>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 500 }}>
              ₹{(item.product_price * item.quantity).toLocaleString('en-IN')}
            </p>
            {item.quantity > 1 && (
              <p style={{ fontSize: '0.7rem', color: '#b0a090', fontFamily: 'Jost, sans-serif' }}>
                ₹{item.product_price} each
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CartScreen() {
  const { cart, subtotal, grandTotal, updateQuantity, setStep } = useCheckout();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32 }}
      className="lg:grid-cols-[1fr_360px]"
    >
      <div>
        <div style={{ marginBottom: 32 }} className="animate-fade-up">
          <span className="eco-label">Your Selection</span>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '2rem', fontWeight: 500, color: '#1a1a1a',
          }}>
            Shopping Cart
          </h2>
          <p style={{ fontSize: '0.75rem', color: '#8c7a6a', fontFamily: 'Jost, sans-serif', marginTop: 4 }}>
            {cart.cartItems.length} item{cart.cartItems.length !== 1 ? 's' : ''} · Sustainably sourced
          </p>
        </div>

        <div className="eco-card" style={{ padding: '0 24px' }}>
          {cart.cartItems.length === 0 ? (
            <div style={{ padding: '60px 0', textAlign: 'center' }}>
              <p style={{ fontSize: '2rem', marginBottom: 12 }}>🌿</p>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', color: '#8c7a6a' }}>
                Your cart is empty
              </p>
            </div>
          ) : (
            cart.cartItems.map((item, i) => (
              <CartItem
                key={item.product_id}
                item={item}
                onIncrease={(id) => updateQuantity(id, 1)}
                onDecrease={(id) => updateQuantity(id, -1)}
              />
            ))
          )}
        </div>
        <div style={{ display: 'flex', gap: 24, marginTop: 24, flexWrap: 'wrap' }} className="animate-fade-up delay-300">
          {[
            { icon: '🌱', text: 'Carbon Neutral' },
            { icon: '🔒', text: 'Secure Checkout' },
            { icon: '↩️', text: '30-day Returns' },
          ].map(({ icon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.9rem' }}>{icon}</span>
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.08em', color: '#8c7a6a', fontFamily: 'Jost, sans-serif' }}>
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="animate-fade-up delay-200">
        <div className="eco-card" style={{ padding: 28, position: 'sticky', top: 100 }}>
          <span className="eco-label">Order Summary</span>

          <div style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: '0.82rem', color: '#6a5a4a', fontFamily: 'Jost, sans-serif' }}>Subtotal</span>
              <span style={{ fontSize: '0.82rem', fontFamily: 'Jost, sans-serif' }}>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: '0.82rem', color: '#6a5a4a', fontFamily: 'Jost, sans-serif' }}>Shipping</span>
              <span style={{ fontSize: '0.82rem', fontFamily: 'Jost, sans-serif', color: '#2d7d2d' }}>
                {cart.shipping_fee === 0 ? 'Free' : `₹${cart.shipping_fee}`}
              </span>
            </div>

            {cart.discount_applied > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontSize: '0.82rem', color: '#2d7d2d', fontFamily: 'Jost, sans-serif' }}>Discount</span>
                <span style={{ fontSize: '0.82rem', color: '#2d7d2d', fontFamily: 'Jost, sans-serif' }}>
                  −₹{cart.discount_applied}
                </span>
              </div>
            )}

            <hr className="eco-divider" />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 28 }}>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 500 }}>Total</span>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', fontWeight: 600 }}>
                  ₹{grandTotal.toLocaleString('en-IN')}
                </p>
                <p style={{ fontSize: '0.65rem', color: '#b0a090', fontFamily: 'Jost, sans-serif' }}>Incl. all taxes</p>
              </div>
            </div>

            <button
              className="eco-btn"
              style={{ width: '100%' }}
              onClick={() => setStep(2)}
              disabled={cart.cartItems.length === 0}
            >
              Proceed to Checkout →
            </button>

            <div style={{ textAlign: 'center', marginTop: 16 }}>
              <p style={{ fontSize: '0.65rem', color: '#b0a090', fontFamily: 'Jost, sans-serif', letterSpacing: '0.05em' }}>
                🔒 256-bit SSL encrypted checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
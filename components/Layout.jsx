import { useCheckout } from '../context/CheckoutContext';

const STEPS = ['Cart', 'Address', 'Payment'];

export default function Layout({ children }) {
  const { step } = useCheckout();

  return (
    <div className="texture-bg min-h-screen" style={{ background: '#fdf9f3' }}>
      <header style={{ borderBottom: '1px solid #e8e0d5', background: 'rgba(253,249,243,0.95)', backdropFilter: 'blur(8px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span style={{ fontSize: '1.4rem' }}>🌿</span>
            <div>
              <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 600, color: '#1a1a1a', lineHeight: 1 }}>
                Ecoyaan
              </h1>
              <p style={{ fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8c7a6a', fontFamily: 'Jost, sans-serif' }}>
                Sustainable Living
              </p>
            </div>
          </div>
          {step < 4 && (
            <div className="flex items-center gap-2">
              {STEPS.map((label, i) => {
                const stepNum = i + 1;
                const isActive = step === stepNum;
                const isDone = step > stepNum;
                return (
                  <div key={label} className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <div style={{
                        width: 24, height: 24, borderRadius: '50%',
                        background: isDone ? '#2d7d2d' : isActive ? '#1a1a1a' : 'transparent',
                        border: `1px solid ${isDone || isActive ? 'transparent' : '#c5b8a8'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.3s',
                        fontSize: '0.65rem',
                        fontFamily: 'Jost, sans-serif',
                        color: isDone || isActive ? '#fdf9f3' : '#b0a090',
                      }}>
                        {isDone ? '✓' : stepNum}
                      </div>
                      <span className="hidden sm:block" style={{
                        fontSize: '0.7rem',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        fontFamily: 'Jost, sans-serif',
                        color: isActive ? '#1a1a1a' : isDone ? '#2d7d2d' : '#b0a090',
                        fontWeight: isActive ? 500 : 300,
                      }}>
                        {label}
                      </span>
                    </div>
                    {i < STEPS.length - 1 && (
                      <div style={{ width: 20, height: 1, background: isDone ? '#2d7d2d' : '#e8e0d5', transition: 'background 0.3s' }} />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 relative z-10">
        {children}
      </main>

      <footer style={{ borderTop: '1px solid #e8e0d5', marginTop: 60, padding: '24px 0', textAlign: 'center' }}>
        <p style={{ fontSize: '0.7rem', letterSpacing: '0.1em', color: '#b0a090', fontFamily: 'Jost, sans-serif' }}>
          🌱 Every purchase plants a tree · Carbon-neutral shipping · 100% sustainable packaging
        </p>
      </footer>
    </div>
  );
}
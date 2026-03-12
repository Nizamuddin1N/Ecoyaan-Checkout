import { useState } from 'react';
import { useCheckout } from '../context/CheckoutContext';

const INITIAL = {
  fullName: '',
  email: '',
  phone: '',
  pinCode: '',
  city: '',
  state: '',
};

const STATES = [
  'Andhra Pradesh', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala',
  'Maharashtra', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh',
  'West Bengal', 'Other'
];

function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <label className="eco-label">{label}</label>
      {children}
      {error && (
        <p style={{ fontSize: '0.7rem', color: '#c0392b', marginTop: 4, fontFamily: 'Jost, sans-serif' }}>
          {error}
        </p>
      )}
    </div>
  );
}

function validate(values) {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = 'Full name is required';
  else if (values.fullName.trim().length < 3) errors.fullName = 'Name must be at least 3 characters';

  if (!values.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address';

  if (!values.phone.trim()) errors.phone = 'Phone number is required';
  else if (!/^\d{10}$/.test(values.phone.replace(/\s/g, ''))) errors.phone = 'Enter a valid 10-digit phone number';

  if (!values.pinCode.trim()) errors.pinCode = 'PIN code is required';
  else if (!/^\d{6}$/.test(values.pinCode)) errors.pinCode = 'PIN code must be 6 digits';

  if (!values.city.trim()) errors.city = 'City is required';
  if (!values.state) errors.state = 'Please select a state';

  return errors;
}

export default function AddressScreen() {
  const { setShippingAddress, setStep } = useCheckout();
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...values, [name]: value });
      setErrors(prev => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const newErrors = validate(values);
    setErrors(prev => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = () => {
    const allTouched = Object.keys(INITIAL).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(allTouched);
    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setShippingAddress(values);
      setStep(3);
    }
  };

  const inputStyle = (name) => ({
    ...{},
    borderBottomColor: errors[name] ? '#c0392b' : touched[name] && !errors[name] ? '#2d7d2d' : '#c5b8a8',
  });

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 40, maxWidth: 900, margin: '0 auto' }}
      className="lg:grid-cols-[1fr_300px]"
    >
      <div>
        <div style={{ marginBottom: 40 }} className="animate-fade-up">
          <span className="eco-label">Step 2 of 3</span>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 500, color: '#1a1a1a' }}>
            Delivery Address
          </h2>
          <p style={{ fontSize: '0.75rem', color: '#8c7a6a', fontFamily: 'Jost, sans-serif', marginTop: 4 }}>
            Where should we send your sustainable goods?
          </p>
        </div>

        <div className="eco-card animate-fade-up delay-100" style={{ padding: '36px 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 32px' }} className="sm:grid-cols-2 grid-cols-1">
            <Field label="Full Name" error={errors.fullName}>
              <input
                className="eco-input"
                style={inputStyle('fullName')}
                name="fullName"
                value={values.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Nizamuddin"
              />
            </Field>
            <Field label="Email Address" error={errors.email}>
              <input
                className="eco-input"
                style={inputStyle('email')}
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="nizamuddin00128@gmail.com"
              />
            </Field>
          </div>
          <Field label="Phone Number" error={errors.phone}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
              <span style={{ fontSize: '0.82rem', color: '#8c7a6a', paddingBottom: 8, borderBottom: '1px solid #c5b8a8', fontFamily: 'Jost, sans-serif', whiteSpace: 'nowrap' }}>+91</span>
              <input
                className="eco-input"
                style={{ ...inputStyle('phone'), flex: 1 }}
                name="phone"
                type="tel"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="8081681935"
                maxLength={10}
              />
            </div>
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0 32px' }}>
            <Field label="PIN Code" error={errors.pinCode}>
              <input
                className="eco-input"
                style={inputStyle('pinCode')}
                name="pinCode"
                value={values.pinCode}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="110009"
                maxLength={6}
              />
            </Field>
            <Field label="City" error={errors.city}>
              <input
                className="eco-input"
                style={inputStyle('city')}
                name="city"
                value={values.city}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Delhi"
              />
            </Field>
          </div>
          <Field label="State" error={errors.state}>
            <select
              className="eco-input"
              style={{ ...inputStyle('state'), cursor: 'pointer', appearance: 'none', background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238c7a6a' fill='none' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E") right 4px center no-repeat` }}
              name="state"
              value={values.state}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Select state</option>
              {STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
          <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
            <button className="eco-btn-outline" onClick={() => setStep(1)}>
              ← Back
            </button>
            <button className="eco-btn" onClick={handleSubmit}>
              Continue to Payment →
            </button>
          </div>
        </div>
      </div>
      <div className="animate-fade-up delay-200" style={{ paddingTop: 100 }}>
        <div style={{ padding: 24, background: '#f5f0e8', borderLeft: '2px solid #2d7d2d' }}>
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', fontWeight: 400, color: '#3a2a1a', marginBottom: 8, fontStyle: 'italic' }}>
            "We use your data only to fulfill your order — never for marketing without consent."
          </p>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.1em', color: '#8c7a6a', fontFamily: 'Jost, sans-serif', textTransform: 'uppercase' }}>
            Ecoyaan Privacy Promise
          </p>
        </div>

        <div style={{ marginTop: 24 }}>
          {[
            { icon: '🚚', title: 'Standard Delivery', sub: '5-7 business days' },
            { icon: '📦', title: 'Zero-waste packaging', sub: 'Recycled & compostable' },
          ].map(({ icon, title, sub }) => (
            <div key={title} style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'flex-start' }}>
              <span>{icon}</span>
              <div>
                <p style={{ fontSize: '0.8rem', fontFamily: 'Jost, sans-serif', color: '#3a2a1a' }}>{title}</p>
                <p style={{ fontSize: '0.7rem', color: '#8c7a6a', fontFamily: 'Jost, sans-serif' }}>{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
# Ecoyaan Checkout Flow

A production-grade, multi-step checkout flow built with Next.js, Tailwind CSS, and React Context API.

## Live Demo
🔗 [https://ecoyaan-checkout.vercel.app](https://ecoyaan-checkout.vercel.app)

## Features
- ✅ Server-Side Rendering via `getServerSideProps` fetching from a local mock API
- ✅ 4-step flow: Cart → Shipping Address → Payment → Order Success
- ✅ Quantity controls on cart items
- ✅ Full form validation (email, 10-digit phone, 6-digit PIN, required fields)
- ✅ Errors show on blur, re-validate live on change
- ✅ Simulated payment with loading state
- ✅ Responsive on mobile and desktop
- ✅ Animated step indicator in header

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 14 (Pages Router) |
| Styling | Tailwind CSS + custom CSS variables |
| State | React Context API |
| Fonts | Cormorant Garamond + Jost (Google Fonts) |
| Deployment | Vercel |

## Architecture
```
ecoyaan-checkout/
├── pages/
│   ├── _app.jsx          # Wraps app with CheckoutProvider + Google Fonts
│   ├── index.jsx         # SSR entry — getServerSideProps fetches cart
│   └── api/
│       └── cart.js       # Mock API route returning cart JSON
├── components/
│   ├── Layout.jsx        # Sticky header with step indicator
│   ├── CartScreen.jsx    # Step 1: cart items + order summary
│   ├── AddressScreen.jsx # Step 2: validated address form
│   ├── PaymentScreen.jsx # Step 3: payment method + final review
│   └── SuccessScreen.jsx # Step 4: confirmation + impact stats
├── context/
│   └── CheckoutContext.jsx  # Global state: cart, address, step
└── styles/
    └── globals.css          # Animations, custom utility classes
```

## Key Design Decisions

**SSR:** `getServerSideProps` in `index.jsx` fetches from `/api/cart` at request time. This mirrors real-world behaviour where cart data is user-specific and must be fresh on every page load.

**State Management:** `CheckoutContext` initialises cart from SSR props and shares `cart`, `shippingAddress`, `step`, `subtotal`, and `grandTotal` across all screens without prop drilling.

**Form Validation:** Custom `validate()` function checks all fields. Errors only appear after a field is touched (blurred), then re-validate on every keystroke — standard UX pattern that avoids premature error spam.

## Run Locally
```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/ecoyaan-checkout.git
cd ecoyaan-checkout

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

No `.env` file needed — all data comes from the local mock API.

## Deploy to Vercel

See deployment instructions below.
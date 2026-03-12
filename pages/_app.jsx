import '../styles/globals.css';
import Head from 'next/head';
import { CheckoutProvider } from '../context/CheckoutContext';

const FALLBACK_CART = {
  cartItems: [],
  shipping_fee: 50,
  discount_applied: 0,
};

export default function App({ Component, pageProps }) {
  const { cartData, ...rest } = pageProps;

  return (
    <>
      <Head>
        <title>Checkout — Ecoyaan</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Sustainable living, delivered to your door." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </Head>
      <CheckoutProvider initialCart={cartData || FALLBACK_CART}>
        <Component {...rest} />
      </CheckoutProvider>
    </>
  );
}
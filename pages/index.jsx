import Layout from '../components/Layout';
import CartScreen from '../components/CartScreen';
import AddressScreen from '../components/AddressScreen';
import PaymentScreen from '../components/PaymentScreen';
import SuccessScreen from '../components/SuccessScreen';
import { useCheckout } from '../context/CheckoutContext';

export default function Home() {
  const { step } = useCheckout();

  const renderStep = () => {
    switch (step) {
      case 1: return <CartScreen />;
      case 2: return <AddressScreen />;
      case 3: return <PaymentScreen />;
      case 4: return <SuccessScreen />;
      default: return <CartScreen />;
    }
  };

  return (
    <Layout>
      {renderStep()}
    </Layout>
  );
}

export async function getServerSideProps(context) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  try {
    const res = await fetch(`${baseUrl}/api/cart`);
    if (!res.ok) throw new Error('Failed to fetch cart');
    const cartData = await res.json();

    return {
      props: { cartData },
    };
  } catch (error) {
    return {
      props: {
        cartData: {
          cartItems: [
            {
              product_id: 101,
              product_name: 'Bamboo Toothbrush (Pack of 4)',
              product_price: 299,
              quantity: 2,
              image: 'https://via.placeholder.com/150',
              description: 'BPA-free, biodegradable handles',
            },
            {
              product_id: 102,
              product_name: 'Reusable Cotton Produce Bags',
              product_price: 450,
              quantity: 1,
              image: 'https://via.placeholder.com/150',
              description: 'Set of 6, GOTS certified organic cotton',
            },
          ],
          shipping_fee: 50,
          discount_applied: 0,
        },
      },
    };
  }
}
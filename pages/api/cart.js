export default function handler(req, res) {
  const cartData = {
    cartItems: [
      {
        product_id: 101,
        product_name: 'Bamboo Toothbrush (Pack of 4)',
        product_price: 299,
        quantity: 2,
        image: 'https://via.placeholder.com/150/2d7d2d/ffffff?text=🪥',
        description: 'BPA-free, biodegradable handles',
      },
      {
        product_id: 102,
        product_name: 'Reusable Cotton Produce Bags',
        product_price: 450,
        quantity: 1,
        image: 'https://via.placeholder.com/150/8c6a32/ffffff?text=🛍',
        description: 'Set of 6, GOTS certified organic cotton',
      },
    ],
    shipping_fee: 50,
    discount_applied: 0,
  };

  res.status(200).json(cartData);
}
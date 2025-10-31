'use client';

import CartCard from '@/components/addtocart/CartCard';
import { RootState } from '@/redux/store';
import { useSelector } from 'react-redux';

const CartPage = () => {
  const AddToCartItems = useSelector((state: RootState) => state.cart.items);

  return (
    <div className='p-6 space-y-4'>
      {AddToCartItems.length === 0 ? (
        <p className='text-center text-gray-500 text-lg'>
          Your cart is empty 🛒
        </p>
      ) : (
        <CartCard />
      )}
    </div>
  );
};

export default CartPage;

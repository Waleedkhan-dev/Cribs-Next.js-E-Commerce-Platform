'use client';

import Link from 'next/link';
import { FaShoppingCart } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { Fragment, FC, useMemo } from 'react';

const CartSection: FC = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const { totalItems, totalPrice } = useMemo(() => {
    let totalItems = 0;
    let totalPrice = 0;

    cartItems.forEach((item) => {
      const quantity = item.quantity || 1;
      const price = item.newPrice || item.price || 0;
      totalItems += quantity;
      totalPrice += price * quantity;
    });

    return { totalItems, totalPrice };
  }, [cartItems]);

  return (
    <Fragment>
      <div className='flex items-center gap-4 backdrop-blur-md px-4 py-2 transition-all duration-300 cursor-pointer'>
        <Link
          href='/pages/cart'
          className='relative h-[30px] w-[30px] cursor-pointer flex items-center justify-center bg-white rounded-full transition-transform duration-200'
        >
          <div>
            <FaShoppingCart className='text-black' />
          </div>

          {totalItems > 0 && (
            <span className='absolute -top-1 -right-1 bg-black text-white text-[10px] font-semibold rounded-full h-[16px] w-[16px] flex items-center justify-center'>
              {totalItems}
            </span>
          )}
        </Link>

        <div className='flex flex-col leading-tight text-white'>
          <p className='font-inter font-normal text-[11px] leading-[16.5px] uppercase'>
            Cart
          </p>
          <span className='font-inter font-bold text-[14px] leading-[21px] uppercase'>
            ${totalPrice.toFixed(1)}
          </span>
        </div>
      </div>
    </Fragment>
  );
};

export default CartSection;

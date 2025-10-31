'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '../ui/button';
import { Product } from '@/types/product';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from '@/redux/features/cartSlice';
import { MdDelete } from 'react-icons/md';

import { toast } from 'react-toastify';

const CartCard = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state: RootState) => state.cart);

  const addQuantity = (id: number) => {
    dispatch(increaseQuantity(id));
  };
  const RemoveItem = (id: number) => {
    dispatch(removeFromCart(id));
    toast.success('Removed from cart!');
  };

  const decreaseQty = (id: number) => {
    dispatch(decreaseQuantity(id));
  };

  // 🧮 Calculate totals dynamically
  const subtotal = items.reduce(
    (acc: number, item: Product) => acc + item?.newPrice * item.quantity,
    0
  );
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = +(subtotal * 0.08).toFixed(2);
  const orderTotal = +(subtotal + shipping + tax).toFixed(2);

  return (
    <div className='w-full flex flex-col items-end lg:flex-row justify-between gap-6 p-6 bg-white '>
      <div className='w-full lg:w-2/3 flex flex-col gap-5'>
        {items.length === 0 ? (
          <p className='text-gray-500 text-center text-lg'>
            Your cart is empty.
          </p>
        ) : (
          items.map((item: Product) => (
            <div
              key={item.id}
              className='flex flex-col bg-[#FAFAFA]  md:flex-row relative items-start md:items-center gap-6 rounded-xl p-4 '
            >
              <div className='relative bg-white w-[120px] h-[220px] flex-shrink-0'>
                <Image
                  src={item.images[0]}
                  alt={item.title}
                  fill
                  className='object-contain rounded-lg'
                />
              </div>

              <div className='flex-1 bg-[#FAFAFA] flex flex-col justify-between'>
                <div className='flex flex-col items-start gap-1'>
                  <div className='flex items-center justify-between w-full'>
                    <h2 className='text-base md:text-lg font-semibold'>
                      {item.title}
                    </h2>
                    <div className='flex items-center gap-2'>
                      <p className='h-12 w-12 rounded-full bg-[#E2E4EB] '></p>
                      <p className='h-12 w-12 rounded-full bg-red-200 '></p>
                      <span>
                        <MdDelete
                          size={14}
                          className='text-red-500  cursor-pointer'
                          onClick={() => RemoveItem(item.id)}
                        />
                      </span>
                    </div>
                  </div>
                  <p className='text-gray-500'>Quantity: {item.quantity}</p>
                  <p className='text-red-600 font-bold text-lg'>
                    ${(item.newPrice * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className='flex items-center gap-2 mt-3'>
                  <Button
                    variant='outline'
                    onClick={() => decreaseQty(item.id)}
                    size='sm'
                    className='px-3 py-1 border rounded-md hover:bg-gray-100'
                  >
                    -
                  </Button>
                  <span className='font-medium text-base'>{item.quantity}</span>
                  <Button
                    onClick={() => addQuantity(item.id)}
                    variant='outline'
                    size='sm'
                    className='px-3 py-1 border rounded-md hover:bg-gray-100'
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className='w-full lg:w-1/3 border border-aqua rounded-2xl p-6 h-fit bg-white'>
        <h2 className='text-xl font-semibold mb-4'>Order Summary</h2>

        <div className='flex justify-between mb-2'>
          <p className='text-gray-700'>Sub Total:</p>
          <p className='font-medium'>${subtotal.toFixed(2)}</p>
        </div>

        <div className='flex justify-between mb-2'>
          <p className='text-gray-700'>Shipping estimate:</p>
          <p className='font-medium'>${shipping.toFixed(2)}</p>
        </div>

        <div className='flex justify-between mb-2'>
          <p className='text-gray-700'>Tax estimate:</p>
          <p className='font-medium'>${tax.toFixed(2)}</p>
        </div>

        <hr className='my-3' />

        <div className='flex justify-between mb-4'>
          <p className='text-lg font-semibold'>ORDER TOTAL</p>
          <p className='text-lg font-bold text-aqua'>
            ${orderTotal.toFixed(2)}
          </p>
        </div>

        <Link
          href='/pages/checkout'
          className='px-4 block text-center bg-aqua text-white font-semibold py-3 rounded-lg transition-all hover:bg-aqua/90'
        >
          CHECKOUT
        </Link>
      </div>
    </div>
  );
};

export default CartCard;

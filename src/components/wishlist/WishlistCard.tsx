'use client';
import { FC } from 'react';
import Image from 'next/image';
import { Product } from '@/types/product';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { removeFromWishlist } from '@/redux/features/wishlistSlice';
import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from '@/redux/features/cartSlice';
import { Button } from '@/components/ui/button';
import { RootState } from '@/redux/store';

interface WishlistCardProps {
  data: Product;
}

const WishlistCard: FC<WishlistCardProps> = ({ data }) => {
  const dispatch = useDispatch();

  const cartItem = useSelector((state: RootState) =>
    state.cart.items.find((i) => i.id === data.id)
  );

  const { isAuthenticated } = useSelector((state: RootState) => state.user);

  const isInCart = Boolean(cartItem);

  const handleAddToCart = () => {
    dispatch(addToCart(data));
    toast.success('🛒 Added to cart!');
  };
  const handleIncrease = () => {
    dispatch(increaseQuantity(data.id));
  };

  const handleDecrease = () => {
    if (cartItem?.quantity === 1) {
      dispatch(removeFromCart(data.id));
      toast.info('Removed from cart!');
    } else {
      dispatch(decreaseQuantity(data.id));
    }
  };

  const handleRemove = () => {
    dispatch(removeFromWishlist(data.id));
    toast.info('Removed from wishlist!');
  };

  return (
    <div className='border border-gray-300 rounded-xl p-4 flex flex-col justify-between text-center h-[430px]'>
      <div>
        <h3 className='font-bold text-[14px] mb-1'>{data.title}</h3>
        <p className='text-sm text-gray-500 mb-2 border-transparent'>
          ⭐⭐⭐⭐⭐ {data.rating}
        </p>
        <Image
          src={data.images?.[0]}
          alt={data.title}
          width={200}
          height={180}
          className='w-full h-48 object-contain rounded-lg'
        />
        <div className='flex justify-center items-center gap-2 mt-3'>
          <span className='text-lg font-bold text-[#EB4227]'>
            ${data.newPrice}
          </span>
          <span className='text-sm line-through text-gray-700'>
            ${data.oldPrice}
          </span>
        </div>
      </div>

      <div className='flex justify-between items-center mt-4'>
        {isAuthenticated ? (
          <>
            {!isInCart ? (
              <Button
                onClick={handleAddToCart}
                className='bg-aqua hover:bg-aqua text-white px-3 py-1 rounded-md text-sm'
              >
                Add to Cart
              </Button>
            ) : (
              <div className='flex items-center justify-center gap-3'>
                <Button
                  onClick={handleDecrease}
                  className='bg-gray-200 hover:bg-gray-300 text-black w-[32px] h-[32px] rounded-full text-lg'
                >
                  -
                </Button>
                <span className='font-semibold text-sm'>
                  {cartItem?.quantity || 1}
                </span>
                <Button
                  onClick={handleIncrease}
                  className='bg-gray-200 hover:bg-gray-300 text-black w-[32px] h-[32px] rounded-full text-lg'
                >
                  +
                </Button>
              </div>
            )}

            <Button
              onClick={handleRemove}
              className='bg-gray-200 hover:bg-gray-300 text-black px-3 py-1 rounded-md text-sm'
            >
              Remove
            </Button>
          </>
        ) : (
          <div className='flex justify-center w-full'>
            <Button
              disabled
              className='bg-gray-300 text-gray-500 cursor-not-allowed px-4 py-2 rounded-md text-sm'
            >
              View Cart
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistCard;

'use client';
import {
  addToWishlist,
  removeFromWishlist,
} from '@/redux/features/wishlistSlice';
import { RootState } from '@/redux/store';
import { Product } from '@/types/product';
import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';
import { FaHeart } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { SwiperSlide, Swiper } from 'swiper/react';
interface ArrivalCardProps {
  data: Product;
}
const ArrivalCartSection: FC<ArrivalCardProps> = ({ data }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((i) => i.id === data.id);

  const handleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(data.id));
      toast.info('Removed from wishlist!');
    } else {
      dispatch(addToWishlist(data));
      toast.success('❤️ Added to wishlist!');
    }
  };
  const { isAuthenticated } = useSelector((state: RootState) => state.user);
  return (
    <div className='border border-gray-300 rounded-xl p-4 text-center  h-[410px] flex flex-col justify-center'>
      <h3 className='font-bold text-[14px] mb-1'>{data.title}</h3>
      {data.star && (
        <div className='flex items-center gap-1'>
          <span className='text-sm text-gray-500'>{data.star}</span>
          <span className='text-sm text-gray-500'>{data.rating}</span>
        </div>
      )}{' '}
      {data.status ? (
        <span className='bg-black w-auto mx-auto px-2  text-white rounded-2xl text-nowrap text-center'>
          {data.status}
        </span>
      ) : (
        <span className='invisible'>placeholder</span>
      )}
      <div>
        <Swiper className='mb-3'>
          {data.images.map((img, index) => (
            <SwiperSlide key={index}>
              <Image
                src={img}
                alt={data.title}
                className='w-full h-48 object-contain rounded-lg'
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <Link href={`/pages/allproducts/${data.id}`}>
        <div className='flex justify-center items-center gap-2'>
          <span className='text-lg font-bold text-[#000]'>
            ${data.newPrice}
          </span>
        </div>

        <div className='flex justify-between items-center mt-2'>
          <p className='text-sm text-gray-600'>
            {data.totalPerItem} <span className='text-gray-400'>Pre order</span>
          </p>
          {isAuthenticated ? (
            <FaHeart
              onClick={handleWishlist}
              size={16}
              className={`cursor-pointer ${
                isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'
              }`}
            />
          ) : (
            <FaHeart size={16} className='cursor-pointer text-transparent ' />
          )}
        </div>
      </Link>
    </div>
  );
};

export default ArrivalCartSection;

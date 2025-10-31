'use client';

import { FC } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { NewArrivalDataType } from '@/constant/NewArrivalData';
import gift from '../../../public/images/gift.png';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import {
  addToWishlist,
  removeFromWishlist,
} from '@/redux/features/wishlistSlice';
import { toast } from 'react-toastify';
import { FaHeart } from 'react-icons/fa';
import Link from 'next/link';

interface ArrivalCardProps {
  data: NewArrivalDataType;
}

const LeftCard: FC<ArrivalCardProps> = ({ data }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((i) => i.id === data.id);
  const { isAuthenticated } = useSelector((state: RootState) => state.user);

  const handleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(data.id));
      toast('Removed from Wishlist');
    } else {
      dispatch(addToWishlist(data));
      toast.success('Added to Wishlist ❤️');
    }
  };

  return (
    <div
      className='border border-gray-200 rounded-2xl bg-white overflow-hidden transition-all duration-300 
    p-3 sm:p-4 md:p-5 flex flex-col h-full lg:h-[410px]'
    >
      {/* Main Content */}
      <div className='flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 flex-grow'>
        {/* Product Image */}
        <Link
          href={`/pages/allproducts/${data.id}`}
          className='relative w-full sm:w-1/2 flex justify-center items-center bg-white rounded-xl'
        >
          {data.status && (
            <div className='absolute top-3 left-3 flex gap-2'>
              <span className='bg-[#000] text-white text-xs sm:text-sm px-2 py-1 rounded-2xl text-nowrap'>
                {data.status}
              </span>
            </div>
          )}

          <Swiper className='w-full max-w-[220px] sm:max-w-[260px]'>
            {data.images.map((img, index) => (
              <SwiperSlide key={index}>
                <Image
                  src={img}
                  alt={data.title}
                  className='w-full h-[160px] sm:h-[180px] md:h-[200px] lg:h-[220px] object-contain'
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Link>

        <div className='flex flex-col justify-between sm:gap-20 gap-6 w-full sm:w-1/2 text-left'>
          <div>
            <h3 className='font-semibold text-[14px] sm:text-[15px] md:text-[16px] text-gray-800 leading-snug line-clamp-2'>
              {data.title}
            </h3>
            <div className='flex items-center text-yellow-500 text-xs sm:text-sm mt-1'>
              ⭐⭐⭐⭐⭐{' '}
              <span className='text-gray-500 ml-1'>({data.rating})</span>
            </div>
          </div>

          <div className='flex justify-between items-center'>
            <div>
              <p className='text-base sm:text-lg font-bold text-gray-900'>
                ${data.newPrice}
              </p>
              <div className='flex items-center text-xs sm:text-sm'>
                <p>{data.totalPerItem}</p>
                <span className='text-gray-500 ml-1'>Purchases</span>
              </div>
            </div>

            <div className='flex items-center'>
              {isAuthenticated ? (
                <FaHeart
                  onClick={handleWishlist}
                  size={18}
                  className={`cursor-pointer transition-colors duration-300 ${
                    isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'
                  }`}
                />
              ) : (
                <FaHeart className='text-transparent' />
              )}
            </div>
          </div>
        </div>
      </div>

      <hr className='my-2' />

      {data.promotion && (
        <div className='bg-[#FFF6EE] px-3 sm:px-4 py-8 border-gray-100 text-left '>
          <div className='flex items-center gap-3 sm:gap-4'>
            <Image
              src={gift}
              alt='Gift'
              className='w-10 h-10 sm:w-14 sm:h-14 object-contain'
            />
            <div className='text-[12px] sm:text-[13px] text-gray-800'>
              {data.promotion.offers.map((offer, i) => (
                <p key={i} className='leading-snug'>
                  {offer}
                </p>
              ))}
              <p className='text-xs text-gray-500 mt-1'>
                Promotion will expire in {data.promotion.expiry}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeftCard;

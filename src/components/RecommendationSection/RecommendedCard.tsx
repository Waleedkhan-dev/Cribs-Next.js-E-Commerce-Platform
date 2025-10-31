'use client';
import { FC } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { Product } from '@/types/product';
import { RootState } from '@/redux/store';
import {
  addToWishlist,
  removeFromWishlist,
} from '@/redux/features/wishlistSlice';
import { FaHeart } from 'react-icons/fa';
import Link from 'next/link';

interface RecommendedCardProps {
  data: Product;
}

const RecommendedCard: FC<RecommendedCardProps> = ({ data }) => {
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
    <div
      className='
        border border-gray-300 p-2 rounded-xl flex flex-col justify-between 
        h-[410px] sm:h-[390px] xs:h-[360px]
        w-full max-w-[300px] mx-auto transition-all duration-300 
        md:p-4 sm:p-3 xs:p-2
      '
    >
      <div>
        <div className='text-center'>
          <h3
            className='
              font-semibold 
              text-[14px] sm:text-[13px] xs:text-[12px] 
              mb-1 line-clamp-1
            '
          >
            {data?.title}
          </h3>
          <p
            className='
              text-sm sm:text-[13px] xs:text-[12px]
              text-gray-500 mb-2 min-h-[20px]
            '
          >
            {data?.star ? `${data.star} (${data.rating})` : ''}
          </p>

          <div className='mb-2'>
            <span
              className={`
                px-2 py-1 rounded-2xl text-nowrap
                text-xs sm:text-[11px] xs:text-[10px]
                ${
                  data.status
                    ? 'bg-black text-white'
                    : 'bg-transparent text-gray-500'
                }
              `}
            >
              {data.status || ''}
            </span>
          </div>
        </div>

        <div className='relative mb-3'>
          <Swiper
            modules={data.images.length > 1 ? [Pagination] : []}
            pagination={
              data.images.length > 1
                ? { clickable: true, dynamicBullets: true }
                : false
            }
            className='w-full'
          >
            {data.images.map((img, index) => (
              <SwiperSlide key={index}>
                <Image
                  src={img}
                  alt={data.title}
                  width={200}
                  height={180}
                  className='
                    w-full 
                    h-48 sm:h-40 xs:h-32 
                    object-contain rounded-lg
                  '
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <div>
        <Link
          href={`/pages/allproducts/${data.id}`}
          className='
            flex justify-center items-center gap-2 
            text-base sm:text-sm xs:text-[13px]
          '
        >
          <span className='text-lg sm:text-base xs:text-[14px] font-bold text-[#EB4227]'>
            ${data.newPrice}
          </span>
          <span className='text-sm xs:text-[12px] line-through text-gray-700'>
            ${data.oldPrice}
          </span>
          <span
            className='
              bg-[#EB4227] text-white 
              text-sm sm:text-xs xs:text-[11px] 
              px-2 py-1 rounded-2xl text-nowrap
            '
          >
            {data.off}% OFF
          </span>
        </Link>

        <div
          className='
            flex justify-between items-center 
            mt-3 text-sm sm:text-[13px] xs:text-[12px] 
            text-gray-600
          '
        >
          <p>{data.totalPerItem} purchase</p>
          {isAuthenticated ? (
            <FaHeart
              onClick={handleWishlist}
              size={18}
              className={`
              cursor-pointer transition-colors duration-300
              ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}
            `}
            />
          ) : (
            <div>
              <FaHeart size={18} className=' text-transparent' />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecommendedCard;

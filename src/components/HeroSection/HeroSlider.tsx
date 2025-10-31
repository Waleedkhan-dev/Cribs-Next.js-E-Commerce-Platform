'use client';

import { Fragment, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Navigation } from 'swiper/modules';
import Image from 'next/image';
import { HeroData } from '@/constant/HeroData';
import Container from '../Container';
import Link from 'next/link';

const ProductSlider = () => {
  const swiperRef = useRef<any>(null);

  return (
    <Fragment>
      <div className='bg-[#F0E7D9] min-h-[50vh] flex items-center sm:min-h-[60vh] lg:h-[70vh] w-full py-6 sm:py-8 lg:py-10'>
        <Container>
          <div className='flex w-full justify-center lg:justify-end items-start'>
            <div className='max-w-full lg:max-w-[800px] w-full items-center relative px-4 sm:px-6'>
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className='absolute left-0 sm:left-2 top-1/2 px-2 sm:px-3 lg:px-4 cursor-pointer -translate-y-1/2 z-10 bg-white shadow-md py-2 sm:py-2.5 lg:p-2 rounded-lg hover:bg-[#00BFA6] hover:text-white transition text-[10px] sm:text-xs lg:text-sm font-semibold'
              >
                Pr
                <br />e<br />v
              </button>

              {/* Next Button */}
              <button
                onClick={() => swiperRef.current?.slideNext()}
                className='absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md py-2 sm:py-2.5 lg:p-2 rounded-lg hover:bg-[#00BFA6] px-2 sm:px-3 lg:px-4 cursor-pointer hover:text-white transition text-[10px] sm:text-xs lg:text-sm font-semibold'
              >
                N<br />e<br />
                xt
              </button>

              <Swiper
                modules={[Navigation]}
                spaceBetween={40}
                slidesPerView={1}
                loop={true}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                className='w-full'
              >
                {HeroData.map((item, index) => (
                  <SwiperSlide key={index}>
                    <div className='flex flex-col lg:flex-row items-center mt-6 sm:mt-8 lg:mt-12 justify-center lg:justify-end gap-6 sm:gap-8 lg:gap-10 px-6 sm:px-8 lg:px-0'>
                      {/* Text Content */}
                      <div className='w-full lg:w-1/3 flex flex-col gap-3 sm:gap-3.5 lg:gap-4 text-center lg:text-left order-2 lg:order-1'>
                        <h4 className='text-xs sm:text-sm text-textcolor font-semibold uppercase'>
                          {item.title}
                        </h4>
                        <h1 className='font-inter font-normal text-[18px] sm:text-[22px] lg:text-[25px] leading-[28px] sm:leading-[34px] lg:leading-[42px]'>
                          <span className='text-textcolor font-semibold'>
                            Nutri 7-In-1
                          </span>{' '}
                          Base <br className='hidden lg:block' /> On Formula
                          400g
                        </h1>
                        <h1 className='text-xl sm:text-2xl lg:text-4xl font-bold text-gray-900 leading-snug'>
                          {item.subtitle}
                        </h1>
                        <p className='text-gray-600 text-xs sm:text-sm lg:text-base leading-relaxed'>
                          {item.paragraph}
                        </p>
                        <Link href='/pages/cart' className='mx-auto lg:mx-0'>
                          <button className='bg-[#00BFA6] cursor-pointer hover:bg-[#009e8a] text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-md w-fit transition text-sm sm:text-base font-medium'>
                            {item.btn}
                          </button>
                        </Link>
                      </div>

                      {/* Product Image */}
                      <div className='w-full lg:w-1/2 flex justify-center order-1 lg:order-2'>
                        {item.image && (
                          <Image
                            src={item.image}
                            alt='Product Image'
                            width={520}
                            height={520}
                            className='w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] xl:w-[520px] xl:h-[520px] object-contain'
                          />
                        )}
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </Container>
      </div>
    </Fragment>
  );
};

export default ProductSlider;

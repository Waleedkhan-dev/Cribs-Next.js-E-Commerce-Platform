'use client';
import Image from 'next/image';
import klarna from '../../../public/images/klarna.png';
import title from '../../../public/images/krna.png';
import Container from '../Container';
import Link from 'next/link';
import { RecommendedData } from '@/constant/RecommendedData';
import RecommendedCard from '../RecommendationSection/RecommendedCard';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const KlarnaPage = () => {
  return (
    <Container>
      <div className='bg-gradient-to-r mt-10 sm:mt-12 from-[#01A49E] to-[#01C7C0] rounded-xl'>
        <div className='flex flex-col md:flex-row flex-wrap items-center justify-between px-4 sm:px-6 md:px-8 gap-6 md:gap-4 py-6 sm:py-4 lg:py-0'>
          <div className='flex justify-center md:justify-start w-full md:w-auto'>
            <Image
              src={title}
              alt='Klarna'
              width={90}
              height={90}
              className='w-[80px] sm:w-[100px] object-contain'
            />
          </div>

          <div className='relative h-16 sm:h-20 md:h-28 w-full sm:w-[70%] md:w-[30%] flex justify-center md:justify-start'>
            <Image
              src={klarna}
              alt='Klarna'
              fill
              className='object-contain w-full h-full'
            />
          </div>

          <div className='flex flex-col items-center md:items-start gap-3 sm:gap-4 text-center md:text-left'>
            <p className='font-inter text-[11px] sm:text-[12px] uppercase leading-[14px] sm:leading-[16px] text-white font-semibold'>
              Pay with 4 installments, 0% interest
            </p>

            <h1 className='flex flex-col sm:flex-row items-center gap-1 sm:gap-3 justify-center md:justify-start'>
              <span className='font-inter font-bold text-[22px] sm:text-[26px] md:text-[30px] text-white'>
                Baby Milestones
              </span>
              <p className='font-inter font-normal text-[22px] sm:text-[26px] md:text-[32px] text-textcolor'>
                Pay Later
              </p>
            </h1>
          </div>

          <div className='w-full md:w-auto flex justify-center md:justify-end'>
            <Link
              href='/pages/allproducts'
              className='bg-white text-textcolor font-inter font-semibold text-[12px] sm:text-[13px] px-5 py-2 rounded hover:opacity-90 transition text-center w-full sm:w-auto'
            >
              Discover Now
            </Link>
          </div>
        </div>
      </div>

      <div className='py-10  sm:py-12 relative'>
        <div className='flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-center sm:text-left mb-6'>
          <h1 className='font-inter font-bold text-[22px] sm:text-[26px] md:text-[30px] text-[#00A8A8]'>
            Clearance{' '}
            <span className='font-inter font-normal text-black'>
              Sale | Up to 50% OFF
            </span>
          </h1>
          <Link
            href='/pages/allproducts'
            className='text-black text-[13px] sm:text-[14px] px-5 sm:px-6 py-2 rounded font-inter font-semibold hover:opacity-90 transition'
          >
            View All
          </Link>
        </div>

        <Swiper
          modules={[Navigation]}
          loop={true}
          navigation={{
            nextEl: '.next-btn',
            prevEl: '.prev-btn',
          }}
          spaceBetween={20}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
          }}
          className='pb-10'
        >
          {RecommendedData.slice(0, 10).map((item) => (
            <SwiperSlide key={item.id}>
              <RecommendedCard data={item} />
            </SwiperSlide>
          ))}
        </Swiper>

        <button className='prev-btn cursor-pointer absolute left-2 top-1/2 -translate-y-1/2 z-10 hidden sm:block bg-white shadow-md p-3 rounded-lg hover:bg-[#00BFA6] hover:text-white transition'>
          Pr <br /> e <br />v
        </button>
        <button className='next-btn cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 z-10 hidden sm:block bg-white shadow-md p-3 rounded-lg hover:bg-[#00BFA6] hover:text-white transition'>
          N <br /> e <br />
          xt
        </button>
      </div>

      <div className='flex justify-center items-center py-10 sm:py-12 px-4 text-center'>
        <h1 className='font-inter font-bold text-[22px] sm:text-[26px] md:text-[30px] text-[#00A8A8]'>
          Most loved{' '}
          <span className='font-inter font-normal text-black'>
            brands on Swatbabymall
          </span>
        </h1>
      </div>
    </Container>
  );
};

export default KlarnaPage;

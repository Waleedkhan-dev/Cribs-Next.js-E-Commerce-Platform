'use client';
import { Fragment } from 'react';
import { navbarData } from '@/constant/nav';
import Image from 'next/image';
import Link from 'next/link';
import Container from '../Container';

const TopNavbar = () => {
  return (
    <Fragment>
      <div className='w-full bg-[#F9E65C]'>
        <Container>
          <div className='flex flex-row items-center justify-between px-2 py-1 xl:py-0'>
            <div className='flex xl:flex-col  flex-row xl:items-start items-center xl:gap-0 gap-2'>
              <h1 className='font-inter font-bold text-[18px] sm:text-[22px] lg:text-[30px] leading-none capitalize text-[#222]'>
                {navbarData.tilte}
              </h1>
              <p className='font-inter hidden xl:flex font-normal text-[9px] sm:text-[11px] md:text-[12px] text-[#555] mt-1'>
                {navbarData.subtilte}
              </p>
            </div>

            <div className='flex items-center justify-between gap-2 sm:gap-3 lg:gap-8 w-auto mt-0'>
              <div className='xl:flex hidden items-center gap-1 sm:gap-2 bg-white rounded-lg shadow-sm px-2 sm:px-3 md:px-5 py-1 flex-none'>
                <div className='flex items-center'>
                  <p className='font-inter font-bold text-[#EB4227] text-[18px] sm:text-[22px] md:text-[28px] lg:text-[36px] leading-[24px] md:leading-[42px]'>
                    {navbarData.offer}
                  </p>
                  <div className='ml-1 sm:ml-2'>
                    <p className='font-inter text-[8px] sm:text-[9px] md:text-[11px] uppercase leading-[10px] sm:leading-[12px] text-textcolor font-semibold'>
                      SALE <br /> OFF
                    </p>
                  </div>
                </div>

                <div className='w-[1px] bg-gray-300 h-6 sm:h-8 md:h-10 mx-2'></div>

                <div className='ml-1 sm:ml-2 md:ml-4 flex flex-col items-start'>
                  <p className='font-inter text-[8px] sm:text-[10px] md:text-[12px] uppercase text-[#666] font-medium'>
                    {navbarData.permotionCode}
                  </p>
                  <p className='font-inter font-bold text-[10px] sm:text-[12px] md:text-[14px] uppercase text-[#000]'>
                    {navbarData.code}
                  </p>
                </div>
              </div>

              <div className='hidden xl:flex items-end justify-start'>
                {navbarData.image && (
                  <Image
                    src={navbarData.image}
                    alt={navbarData.tilte}
                    width={220}
                    height={220}
                    className='object-contain mr-4 mt-4 lg:mr-6 w-[120px] md:w-[200px]'
                  />
                )}
              </div>
            </div>

            <div className='w-auto flex justify-end'>
              <Link
                href='/pages/wishlist'
                className='bg-aqua cursor-pointer text-white font-inter font-semibold text-[10px] sm:text-[11px] md:text-[12px] px-3 sm:px-4 py-1.5 sm:py-2 rounded hover:opacity-90 transition text-center'
              >
                {navbarData.btn}
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </Fragment>
  );
};

export default TopNavbar;

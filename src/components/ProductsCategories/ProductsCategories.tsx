'use client';

import { Fragment } from 'react';
import Container from '../Container';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import CartProducts from './CartProducts';

import babaycat1 from '../../../public/images/babycat1.png';
import babaycat2 from '../../../public/images/babycat2.png';
import babaycat3 from '../../../public/images/babycat3.png';
import babaycat4 from '../../../public/images/babycat4.png';
import babaycat6 from '../../../public/images/babycat6.png';
import babaycat7 from '../../../public/images/babycat7.png';
import babaycat8 from '../../../public/images/babycat8.png';
import babaycat9 from '../../../public/images/babycat9.png';
import babaycat10 from '../../../public/images/babycat10.png';
import shirt from '../../../public/images/shirt1.png';
import sop from '../../../public/images/sop.png';

export interface Product {
  id: number;
  name: string;
  image: StaticImageData;
}

const ProductsCategories = () => {
  const babayProducts: Product[] = [
    { id: 3, name: 'Pregnancy& Postpartum', image: babaycat3 },
    { id: 4, name: 'Milks and Foods', image: babaycat4 },
    { id: 5, name: 'Diapers and Wipes', image: babaycat10 },
    { id: 6, name: 'Infant', image: babaycat6 },
    { id: 7, name: 'Eat & Drink Supplies', image: babaycat7 },
    { id: 8, name: 'Stroller, Crib, Chair', image: babaycat8 },
    { id: 9, name: 'Washes & Bath', image: babaycat9 },
    { id: 10, name: 'Baby Fashion', image: babaycat10 },
  ];

  return (
    <Fragment>
      <Container>
        <div>
          {/* Section Title */}
          <div className='flex flex-col lg:flex-row justify-center items-center gap-2 mt-12 p-6 text-center'>
            <span className='font-inter font-bold text-[26px] sm:text-[28px] lg:text-[30px] text-[#00A8A8]'>
              Most popular categories
            </span>
            <h1 className='font-inter font-normal text-[26px] sm:text-[28px] lg:text-[30px] text-black'>
              for baby products
            </h1>
          </div>

          {/* Categories Section */}
          <div
            className='
              grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-10
              gap-6 mt-6
              overflow-x-auto lg:overflow-visible
              scrollbar-hide
              px-2
            '
          >
            {/* Clearance */}
            <Link
              href={'pages/newarrival'}
              className='flex flex-col justify-center items-center mb-4 cursor-pointer text-center flex-shrink-0'
            >
              <div className='w-[90px] h-[90px] bg-[#E0F4F4] relative flex justify-center items-center rounded-full overflow-hidden'>
                <Image
                  src={babaycat2}
                  alt='Clearance'
                  fill
                  className='object-contain'
                />
              </div>
              <p className='mt-2 font-inter font-bold text-[14px] text-textcolor'>
                Clearance
              </p>
            </Link>

            {/* New Arrivals */}
            <Link
              href={'pages/newarrival'}
              className='flex flex-col cursor-pointer items-center mb-6 text-center flex-shrink-0'
            >
              <div className='w-[100px] h-[100px] relative flex justify-center items-center rounded-full overflow-hidden'>
                <Image
                  src={babaycat1}
                  alt='New Arrivals'
                  fill
                  className='object-contain'
                />
              </div>
              <p className='mt-2 font-inter font-bold text-[14px] text-textcolor'>
                New Arrivals
              </p>
            </Link>

            {babayProducts.map((product) => (
              <div key={product.id} className='flex-shrink-0'>
                <CartProducts product={product} />
              </div>
            ))}
          </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 py-8 w-full'>
          {/* First Banner */}
          <div className='relative h-[30vh] flex justify-between items-center rounded-2xl bg-[#5F81A2] overflow-hidden'>
            <div className='z-10 px-4 text-white flex flex-col items-center sm:items-start'>
              <div className='flex items-center gap-2 text-lg font-semibold'>
                <p className='font-inter text-[18px] uppercase'>Best Price</p>
                <h1 className='font-inter font-bold text-[35px] sm:text-[45px]'>
                  $123
                </h1>
              </div>

              <div className='flex flex-col gap-1'>
                <p className='text-[13px]'>3 Cotton Rib</p>
                <p className='text-[13px]'>Body Products</p>
                <Link
                  href='/pages/cart'
                  className='bg-white text-textcolor px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition'
                >
                  Shop Now
                </Link>
              </div>
            </div>

            <div className='absolute inset-0'>
              <Image
                src={shirt}
                alt='shirt'
                fill
                className='object-cover object-right'
                priority
              />
            </div>
          </div>

          <div className='relative h-[30vh] flex rounded-2xl bg-[#F0E6D9] overflow-hidden'>
            {/* Background Image */}
            <Image
              src={sop}
              alt='soap'
              fill
              className='object-cover object-bottom-left'
              priority
            />

            {/* Text Content */}
            <div className='absolute bottom-4 right-4 sm:right-8 sm:bottom-6 z-10 text-end sm:text-left'>
              <h1 className='bg-white text-textcolor px-4 py-1 rounded-xl font-bold text-[22px] sm:text-[25px] mb-1 inline-block'>
                10% off
              </h1>
              <h1 className='text-textcolor font-bold text-[22px] sm:text-[25px]'>
                for Diapers
              </h1>
              <p className='text-gray-700 text-[13px] sm:text-[14px] mt-2'>
                Earn 10% Cash back on <br /> Swatbabymall.{' '}
                <Link
                  href='/pages/allproducts'
                  className='border-b border-black text-textcolor hover:text-[#00A8A8]'
                >
                  Explore Now!
                </Link>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Fragment>
  );
};

export default ProductsCategories;

'use client';
import { Fragment } from 'react';
import Container from '../Container';
import Link from 'next/link';
import Image from 'next/image';
import main from '../../../public/articals/main.png';
import { articles } from '@/constant/articles';
const NewTodaypage = () => {
  return (
    <Fragment>
      <Container>
        <div className='flex justify-between items-center mb-6'>
          <h1 className='font-inter font-bold text-[28px] sm:text-[32px] leading-[36px] text-[#00A8A8]'>
            What’s <span className='font-normal text-black'>Today</span>
          </h1>
          <Link
            href='/articles'
            className='text-gray-800 text-sm font-medium hover:underline'
          >
            See more articles
          </Link>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-[30%_70%] gap-6'>
          <div
            className='relative h-[30vh] w-full bg-cover bg-center rounded-xl flex flex-col justify-end p-6 text-white'
            style={{
              backgroundImage: `url(${main.src})`,
            }}
          >
            <div className='absolute inset-0 bg-black/40 rounded-xl'></div>
            <div className='relative z-10'>
              <h4 className='font-inter font-semibold text-[18px] leading-[22px] mb-2'>
                Babies in Winter: How to protect your <br /> newborn in cold
                weather
              </h4>
              <p className='text-sm text-gray-200'>
                45 Minutes ago in Experience
              </p>
            </div>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            {articles.slice(0, 4).map((item, index) => (
              <div
                key={index}
                className='flex gap-4 items-start border-b border-gray-200 pb-4 last:border-none'
              >
                <div className='relative w-[100px] h-[70px] flex-shrink-0 rounded-lg overflow-hidden'>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className='object-cover'
                  />
                </div>

                <div className='flex flex-col justify-between text-sm'>
                  <h2 className='font-inter font-semibold text-[15px] leading-[20px] text-black'>
                    {item.title}
                  </h2>
                  <p className='text-xs text-gray-500 mt-1'>
                    {item.timeRequired}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Fragment>
  );
};

export default NewTodaypage;

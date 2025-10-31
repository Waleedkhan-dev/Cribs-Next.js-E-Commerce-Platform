'use client';

import { Fragment } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Container from '@/components/Container';
import about from '../../../../public/about/about.png';
import about1 from '../../../../public/about/about1.png';
import AboutCart from '@/components/about/AboutCart';
import OurMission from '@/components/about/OurMisstion';
import LeaderShip from '@/components/about/LeaderShip';
import star from '../../../../public/about/star.png';
import Link from 'next/link';

const AboutPage = () => {
  return (
    <Fragment>
      <Container>
        <section className='grid grid-cols-1 p-3 mt-6 rounded relative bg-[#DEE2E6] h-[] px-5 lg:grid-cols-[30%_70%]  items-center py-2'>
          <div className='space-y-4'>
            <h1 className='font-inter font-bold text-[32px] leading-[40px] text-gray-900'>
              Best Experience
            </h1>
            <h2 className='font-inter font-semibold text-[30px] leading-[36px] text-gray-900'>
              Always Wins
            </h2>
            <p className='text-gray-600 text-base leading-relaxed'>
              #1 Online Marketplace for Electronic & Technology in Manhattan, CA
            </p>
          </div>

          <div className='w-full  h-[250px] relative'>
            <Image
              src={about}
              alt='About Illustration'
              fill
              className='object-contain w-full bottom-0 rounded-xl'
              priority
            />
          </div>
        </section>

        <section className='bg-white p-6 sm:p-8 rounded-2xl'>
          <div className='flex flex-col lg:flex-row justify-between items-center gap-8'>
            <h3 className='text-center lg:text-left text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-800 leading-snug max-w-2xl'>
              Our purpose is to{' '}
              <span className='text-aqua font-bold'>
                enrich <br className='hidden sm:block' />
              </span>{' '}
              and <span className='text-aqua font-bold'>enhance lives</span>{' '}
              through <br className='hidden sm:block' />
              technology.
            </h3>

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-xl text-center sm:text-left'>
              <div>
                <h4 className='text-xl sm:text-2xl font-bold text-gray-900'>
                  $12.5M
                </h4>
                <p className='text-gray-600 text-xs sm:text-sm uppercase leading-snug'>
                  Total revenue from <br /> 2001 - 2023
                </p>
              </div>

              <div>
                <h4 className='text-xl sm:text-2xl font-bold text-gray-900'>
                  $12K+
                </h4>
                <p className='text-gray-600 text-xs sm:text-sm uppercase leading-snug'>
                  Orders delivered <br /> successfully every day
                </p>
              </div>

              <div>
                <h4 className='text-xl sm:text-2xl font-bold text-gray-900'>
                  725+
                </h4>
                <p className='text-gray-600 text-xs sm:text-sm uppercase leading-snug'>
                  Stores and offices in <br /> U.S. & worldwide
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className='grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-16'>
          <div className='relative bg-aqua h-[350px] rounded-2xl overflow-hidden'>
            <Image
              src={about1}
              alt='About Illustration 2'
              fill
              className='object-cover'
            />
          </div>

          <div className='space-y-5'>
            <h2 className='text-2xl md:text-3xl font-bold text-gray-900 leading-snug'>
              We connect millions of buyers and sellers around the world,
              empowering people & creating economic opportunity for all.
            </h2>
            <p className='text-gray-600 text-base leading-relaxed'>
              Within our markets, millions of people around the world connect —
              both online and offline — to make, sell, and buy unique goods. We
              also offer a wide range of Seller Services and tools that help
              creative entrepreneurs start, manage, and scale their businesses.
            </p>
            <Button className='bg-aqua hover:bg-aqua/90 text-white px-6 py-3 rounded-xl'>
              OUR SHOWREEL
            </Button>
          </div>
        </section>
        <div>
          <AboutCart />
        </div>
        <div className=''>
          <OurMission />
        </div>
        <div>
          <LeaderShip />
        </div>
        <div className='mt-24 py-2 rounded-2xl'>
          <div className='h-[15vh] bg-aqua flex items-center justify-center '>
            <div className='flex justify-center items-center gap-2'>
              <Image src={star} width={20} height={20} alt='start' /> member gte{' '}
              <span className='uppercase text-yellow-500'>free Shipping</span>{' '}
              with the no order minianmi * REstrirctionm apply{' '}
              <Link href='/pages/getfree'>Try free 30-days trial!</Link>
            </div>
          </div>
        </div>
      </Container>
    </Fragment>
  );
};

export default AboutPage;

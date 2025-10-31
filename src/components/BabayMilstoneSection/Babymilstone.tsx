'use client';

import { Fragment } from 'react';
import Image, { StaticImageData } from 'next/image';
import Container from '../Container';

import milstoneBg from '../../../public/images/milstone.png';
import milstone1 from '../../../public/images/milston1.png';
import milstone2 from '../../../public/images/milston2.png';
import milstone3 from '../../../public/images/milston3.png';
import milstone4 from '../../../public/images/milston4.png';

interface Product {
  image: StaticImageData;
  title: string;
  duration: string;
}

const milestoneData: Product[] = [
  { image: milstone1, title: 'Sleep Training', duration: '0–6 months' },
  { image: milstone2, title: 'Starting Solids', duration: '6–12 months' },
  { image: milstone3, title: 'On the Move', duration: '12–24 months' },
  { image: milstone4, title: 'Potty Training', duration: '2–4 years' },
];

const Babymilestone = () => {
  return (
    <Fragment>
      <Container>
        <div
          className='relative  rounded-[5px] mt-12 px-5 py-12 bg-cover bg-center text-white overflow-hidden'
          style={{ backgroundImage: `url(${milstoneBg.src})` }}
        >
          <div className='relative z-10 text-center'>
            <h1 className='font-inter font-normal text-[24px] sm:text-[30px] md:text-[38px] leading-[30px] sm:leading-[38px] md:leading-[42px] text-textcolor'>
              Prepare for{' '}
              <span className='font-bold text-[#00A8A8]'>Baby Milestones</span>
            </h1>
          </div>

          <div className='flex flex-wrap justify-between items-center mt-6 gap-4'>
            {milestoneData.map((data, index) => (
              <div
                key={index}
                className='bg-white w-full sm:w-[48%] md:w-[23%] flex flex-col items-center justify-center text-center rounded-[5px] overflow-hidden'
              >
                <div className='relative w-full h-52 mb-4'>
                  <Image
                    src={data.image}
                    alt={data.title}
                    fill
                    className='object-cover'
                  />
                </div>
                <div className='py-4'>
                  <h2 className='font-inter font-bold text-[18px] sm:text-[20px] leading-[28px] sm:leading-[30px] tracking-[0%] text-black'>
                    {data.title}
                  </h2>
                  <p className='font-inter text-gray-600 text-[12px] sm:text-[14px] mt-1'>
                    {data.duration}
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

export default Babymilestone;

import { Fragment } from 'react';
import Image, { StaticImageData } from 'next/image';
import FeedCards from './FeedCards';
import image from '../../../public/newarrival/f1.png';
import image1 from '../../../public/newarrival/f2.png';
import image2 from '../../../public/newarrival/f3.png';
import image3 from '../../../public/newarrival/f4.png';
import Link from 'next/link';

interface BedroomDataType {
  title?: string;
  pic: StaticImageData;
  name: string;
}

const FeedingEssentials = () => {
  const BedroomData: BedroomDataType[] = [
    { pic: image, name: 'Breast Feeding' },
    { pic: image1, name: 'Bottle Feeding' },
    { pic: image2, name: 'Pacifiers' },
    { pic: image3, name: 'Bibs' },
  ];

  return (
    <Fragment>
      <div className='bg-[#F6F1E9] rounded-lg p-4'>
        <div className='flex flex-col sm:flex-row justify-between items-center px-4 mb-4'>
          <h1 className='font-inter font-bold text-[28px] sm:text-[30px] leading-[32px] sm:leading-[36px] text-[#00A8A8] text-start'>
            Feeding{' '}
            <span className='font-inter font-normal text-[28px] sm:text-[30px] leading-[32px] sm:leading-[36px] text-black text-center'>
              Essentials
            </span>
          </h1>
          <Link
            href='/pages/allproducts'
            className='cursor-pointer mt-2 sm:mt-0'
          >
            view all
          </Link>
        </div>

        <div className='grid grid-cols-2 sm:grid-cols-4 gap-4 justify-center items-center mb-4'>
          {BedroomData.map((item, index) => (
            <div
              key={index}
              className='flex flex-col relative items-center gap-2'
            >
              <div className='w-[80px] sm:w-[100px] h-[80px] sm:h-[100px] relative flex justify-center items-center rounded-full overflow-hidden'>
                {item.pic && (
                  <Image
                    src={item.pic}
                    alt={item.name}
                    fill
                    className='object-contain'
                  />
                )}
              </div>
              <p className='mt-2 font-inter font-bold text-[12px] sm:text-[14px] text-center text-textcolor'>
                {item.name}
              </p>
            </div>
          ))}
        </div>

        <FeedCards />
      </div>
    </Fragment>
  );
};

export default FeedingEssentials;

import { Fragment } from 'react';
import Image from 'next/image';
import BedRoomCard from './BedRoomCard';
import image from '../../../public/newarrival/bed1.png';
import image1 from '../../../public/newarrival/bed2.png';
import image2 from '../../../public/newarrival/bed3.png';
import image3 from '../../../public/newarrival/bed4.png';
import Link from 'next/link';

interface BedroomDataType {
  title?: string;
  pic: any;
  name: string;
}

const BedrooomEssentials = () => {
  const BedroomData: BedroomDataType[] = [
    { pic: image, name: 'Beach and water' },
    { pic: image1, name: 'Trampolines' },
    { pic: image2, name: 'Ride ons' },
    { pic: image3, name: 'Outdoor Games' },
  ];

  return (
    <Fragment>
      <div className='bg-[#E8F2F2] rounded-lg p-6'>
        <div className='flex flex-col sm:flex-row justify-between items-center px-4 mb-4'>
          <h1 className='font-inter font-bold text-[28px] sm:text-[30px] leading-[32px] sm:leading-[36px] text-[#00A8A8] text-start'>
            Bedroom{' '}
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

        <div className='grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4 justify-center items-center'>
          {BedroomData.map((item, index) => (
            <div key={index} className='flex flex-col items-center gap-2'>
              <div className='w-[80px] sm:w-[100px] h-[80px] sm:h-[100px] relative flex justify-center items-center rounded-full overflow-hidden'>
                <Image
                  src={item.pic}
                  alt={item.name}
                  fill
                  className='object-contain'
                />
              </div>
              <p className='mt-2 font-inter font-bold text-[12px] sm:text-[14px] text-center text-textcolor'>
                {item.name}
              </p>
            </div>
          ))}
        </div>

        <BedRoomCard />
      </div>
    </Fragment>
  );
};

export default BedrooomEssentials;

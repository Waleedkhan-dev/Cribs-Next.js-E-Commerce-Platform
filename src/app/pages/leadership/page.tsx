'use client';

import { LeaderShipData } from '@/constant/about';
import Image from 'next/image';

const Leaders = () => {
  return (
    <div className='py-10 px-6'>
      <h1 className='text-2xl font-semibold text-center mb-10'>
        Our Leadership Team
      </h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4'>
        {LeaderShipData.map((leader, index) => (
          <div
            key={index}
            className='bg-white transition p-4 flex flex-col items-start text-start shadow-sm hover:shadow-md h-[280px]'
          >
            <div className='w-full h-[230px] mb-3 overflow-hidden'>
              <Image
                src={leader.image}
                alt={leader.name}
                width={250}
                height={230}
                className='w-full h-full object-cover'
              />
            </div>
            <h3 className='text-lg font-semibold'>{leader.name}</h3>
            <p className='text-sm text-gray-600'>{leader.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaders;

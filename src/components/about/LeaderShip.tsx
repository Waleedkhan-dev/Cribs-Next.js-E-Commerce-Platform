'use client';

import { LeaderShipData } from '@/constant/about';
import Image from 'next/image';
import Link from 'next/link';

const LeaderShip = () => {
  return (
    <div className='py-10'>
      <div className='flex justify-between items-center py-6 px-6'>
        <h1 className='font-semibold text-black text-xl'>Leadership</h1>
        <Link
          href='/pages/leadership'
          className='text-blue-600 hover:underline'
        >
          View All
        </Link>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 px-6'>
        {LeaderShipData.slice(0, 5).map((leader, index) => (
          <div
            key={index}
            className='bg-white transition p-4 flex flex-col items-start text-start  h-[280px]'
          >
            <div className='w-full h-[230px] mb-3 overflow-hidden'>
              <Image
                src={leader.image}
                alt={leader.name}
                width={250}
                height={230}
                className='w-full rounded h-full object-cover'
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

export default LeaderShip;

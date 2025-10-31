import Image from 'next/image';
import mission from '../../../public/about/mission.png';
import { AboutMisstioData, HistoryData } from '@/constant/about';
import { Fragment } from 'react';

const OurMission = () => {
  return (
    <Fragment>
      <section className='flex flex-col items-center py-10 px-4 sm:px-6 lg:px-8'>
        <div className='w-full max-w-6xl flex flex-col items-start space-y-4 text-center sm:text-left'>
          <h2 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 capitalize'>
            {AboutMisstioData.title}
          </h2>
          <p className='text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed'>
            {AboutMisstioData.description}
          </p>
        </div>

        <div className='relative w-full h-[25vh] sm:h-[25vh] lg:h-[30vh] rounded-xl mt-6 overflow-hidden shadow-md'>
          <Image
            src={mission}
            alt='Our Mission'
            fill
            className='object-cover object-center'
            priority
          />
        </div>
      </section>
      <div>
        <section className='py-10 px-4 sm:px-6 lg:px-8 '>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center sm:text-left mb-8'>
              <h1 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 capitalize mb-3'>
                {HistoryData.title}
              </h1>
              <p className='text-gray-600 text-sm sm:text-base leading-relaxed'>
                {HistoryData.description}
              </p>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
              {HistoryData.datePerformance?.map((item, index) => (
                <div
                  key={index}
                  className=' flex flex-col sm:flex-row sm:items-center gap-3 '
                >
                  <div className='text-black font-bold text-xl sm:text-2xl'>
                    {item.date}
                  </div>
                  <div className='text-gray-700 text-sm sm:text-base'>
                    {item.invent}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <hr />
      </div>
    </Fragment>
  );
};

export default OurMission;

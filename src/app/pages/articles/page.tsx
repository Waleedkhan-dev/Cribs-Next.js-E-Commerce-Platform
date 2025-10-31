import Container from '@/components/Container';
import { articles } from '@/constant/articles';
import Image from 'next/image';
import { Fragment } from 'react';

const ArticalSection = () => {
  return (
    <Fragment>
      <Container>
        <div className='flex justify-between items-center mb-6'>
          <h1 className='font-inter font-bold text-[28px] sm:text-[32px] leading-[36px] text-[#00A8A8]'>
            All <span className='font-normal text-black'>Articles</span>
          </h1>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {articles.map((item, index) => (
            <div
              key={index}
              className='bg-white rounded-xl shadow-md hover:shadow-lg transition p-3 flex flex-col'
            >
              <div className='relative w-full h-[180px] rounded-lg overflow-hidden mb-3'>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className='object-cover'
                />
              </div>

              <h2 className='font-semibold text-[16px] leading-[22px] text-gray-800 mb-1'>
                {item.title}
              </h2>
              <p className='text-xs text-gray-500'>{item.timeRequired}</p>
            </div>
          ))}
        </div>
      </Container>
    </Fragment>
  );
};
export default ArticalSection;

'use client';

import { Fragment, useState } from 'react';
import Container from '../Container';
import { NewArrivalData } from '@/constant/NewArrivalData';
import ArrivalCartSection from './ArrivalCartSection';
import LeftCard from './LeftCard';
import NewArrivalFilterBar from './NewArrivalFilterBar';
import BedrooomEssentials from './BedrooomEssentials';
import FeedingEssentials from './FeedingEssentials';
import Link from 'next/link';

const NewArrivalPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('Featured');
  const filterData =
    selectedFilter === 'Featured'
      ? NewArrivalData
      : NewArrivalData.filter(
          (item) => item.category.toLowerCase() === selectedFilter.toLowerCase()
        );

  return (
    <Fragment>
      <Container>
        <div className='py-12'>
          <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center px-4 gap-4'>
            <h1 className='font-inter font-bold text-[30px] leading-[36px] text-[#00A8A8] text-start'>
              New{' '}
              <span className='font-inter font-normal text-[30px] leading-[36px] text-black'>
                Arrival
              </span>
            </h1>
            <Link
              href='/pages/allproducts'
              className='text-sm sm:text-base cursor-pointer hover:text-aqua'
            >
              view all
            </Link>
          </div>

          <div className='py-6'>
            <NewArrivalFilterBar
              selectedFilter={selectedFilter}
              onFilterSelect={setSelectedFilter}
            />
          </div>

          {/* Main Grid */}
          <div className='grid grid-cols-1 lg:grid-cols-[35%_65%] items-start gap-5'>
            {/* Left Cards */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-1 gap-6'>
              {filterData.length > 0 ? (
                filterData
                  .slice(0, 2)
                  .map((data) => <LeftCard key={data.id} data={data} />)
              ) : (
                <p>No data found</p>
              )}
            </div>

            {/* Right Cart Section */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4'>
              {filterData.length > 0 ? (
                filterData
                  .slice(0, 6)
                  .map((data) => (
                    <ArrivalCartSection key={data.id} data={data} />
                  ))
              ) : (
                <div>No products found.</div>
              )}
            </div>
          </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-8'>
          <BedrooomEssentials />
          <FeedingEssentials />
        </div>
      </Container>
    </Fragment>
  );
};

export default NewArrivalPage;

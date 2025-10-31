'use client';
import { FC, Fragment } from 'react';
import Container from '../Container';

interface RecommendedFilterBarProps {
  selectedFilter: string;
  onFilterSelect: (filter: string) => void;
}

const filters = [
  'Best Sellers',
  'Top Rated',
  'Pregnancy & Postpartum',
  'Milks & Foods',
  'Diapers & Wipes',
  'Infant',
  'Strollers',
  'Baby Out',
];

const RecommendedFilterBar: FC<RecommendedFilterBarProps> = ({
  selectedFilter,
  onFilterSelect,
}) => {
  return (
    <Fragment>
      <Container>
        <div className='flex items-center gap-3 md:gap-4 overflow-x-auto py-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100'>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => onFilterSelect(filter)}
              className={`flex-shrink-0 text-nowrap font-inter font-bold text-[13px] text-center capitalize  rounded cursor-pointer transition 
              ${selectedFilter === filter ? 'bg-aqua p-2 text-white' : ''}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </Container>
    </Fragment>
  );
};

export default RecommendedFilterBar;

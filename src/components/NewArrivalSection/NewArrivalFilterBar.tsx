'use client';
import { FC, Fragment } from 'react';

interface RecommendedFilterBarProps {
  selectedFilter: string;
  onFilterSelect: (filter: string) => void;
}

const filters = [
  'Featured',
  'Top Rated',
  'Pregnancy & Postpartum',
  'Milks & Foods',
  'Diapers & Wipes',
  'Infant',
  'Strollers',
  'Baby Out',
];

const NewArrivalFilterBar: FC<RecommendedFilterBarProps> = ({
  selectedFilter,
  onFilterSelect,
}) => {
  return (
    <Fragment>
      <div className='overflow-x-auto w-full'>
        <div className='flex gap-2 md:gap-4 min-w-max'>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => onFilterSelect(filter)}
              className={`font-inter font-bold text-[13px] leading-[19.5px] text-center align-middle capitalize px-4 py-2 rounded cursor-pointer transition whitespace-nowrap
                ${
                  selectedFilter === filter
                    ? 'bg-aqua text-white'
                    : 'bg-[#EDF0F7] text-black hover:bg-aqua hover:text-white'
                }
              `}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </Fragment>
  );
};

export default NewArrivalFilterBar;

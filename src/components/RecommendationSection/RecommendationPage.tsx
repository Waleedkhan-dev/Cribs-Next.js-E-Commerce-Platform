'use client';

import { Fragment, useState } from 'react';
import Container from '../Container';
import RecommendedFilterBar from './RecommendedFilterBar';
import { RecommendedData } from '@/constant/RecommendedData';
import RecommendedCard from './RecommendedCard';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// Swiper CSS
import 'swiper/css';
import 'swiper/css/navigation';

const RecommendationPage = () => {
  const categories = Array.from(
    new Set(RecommendedData.map((item) => item.category))
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState<string>(categories[0]);

  const filteredData = RecommendedData.filter(
    (item) => item.category === selectedFilter
  );

  const handleNext = () => {
    setActiveIndex((prev) => {
      const nextIndex = (prev + 1) % categories.length;
      setSelectedFilter(categories[nextIndex]);
      return nextIndex;
    });
  };

  const handlePrevious = () => {
    setActiveIndex((prev) => {
      const prevIndex = (prev - 1 + categories.length) % categories.length;
      setSelectedFilter(categories[prevIndex]);
      return prevIndex;
    });
  };

  return (
    <Fragment>
      <Container>
        <div className='py-12 text-center'>
          <h1 className='font-inter font-bold text-[30px] text-[#00A8A8]'>
            Recommended{' '}
            <span className='font-normal text-black'>by Swatbabymall</span>
          </h1>
        </div>

        <RecommendedFilterBar
          selectedFilter={selectedFilter}
          onFilterSelect={(filter) => {
            setSelectedFilter(filter);
            setActiveIndex(categories.indexOf(filter));
          }}
        />

        <div className='relative mt-6 '>
          <button
            onClick={handlePrevious}
            className='absolute z-10 left-2 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded-lg hover:bg-[#00BFA6] hover:text-white transition cursor-pointer'
          >
            Pr
            <br />e<br />v
          </button>

          <button
            onClick={handleNext}
            className='absolute z-10 right-2 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded-lg hover:bg-[#00BFA6] hover:text-white transition cursor-pointer'
          >
            N<br />e<br />
            xt
          </button>

          <Swiper
            modules={[Navigation]}
            spaceBetween={10}
            navigation
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 5 },
            }}
          >
            {filteredData.map((product) => (
              <SwiperSlide key={product.id}>
                <RecommendedCard data={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </Fragment>
  );
};

export default RecommendationPage;

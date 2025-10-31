import Babymilstone from '@/components/BabayMilstoneSection/Babymilstone';
import ProductSlider from '@/components/HeroSection/HeroSlider';
import KlarnaPage from '@/components/KlarnaSection/KlarnaPage';
import NewArrivalPage from '@/components/NewArrivalSection/NewArrivalPage';
import NewTodaypage from '@/components/NewTodaySection/NewTodaypage';
import ProductsCategories from '@/components/ProductsCategories/ProductsCategories';
import RecommendationPage from '@/components/RecommendationSection/RecommendationPage';
import { Fragment } from 'react';

export default function Home() {
  return (
    <Fragment>
      <div className=''>
        <ProductSlider />
        <ProductsCategories />
        <RecommendationPage />
        <Babymilstone />
        <KlarnaPage />
        <div className='mt-24'>
          <NewArrivalPage />
        </div>
        <div className='mt-24'>
          <NewTodaypage />
        </div>
      </div>
    </Fragment>
  );
}

'use client';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { RecommendedData } from '@/constant/RecommendedData';
import RecommendedCard from '@/components/RecommendationSection/RecommendedCard';

const ProductsPage = () => {
  const searchQuery = useSelector((state: RootState) =>
    state.search.query.toLowerCase()
  );
  const selectedCategory = useSelector(
    (state: RootState) => state.category.selectedCategory
  );

  const filteredProducts = RecommendedData.filter((item) => {
    if (searchQuery.trim() !== '') {
      return item.category.toLowerCase().includes(searchQuery);
    }

    if (
      selectedCategory &&
      selectedCategory !== '' &&
      selectedCategory !== 'All Category'
    ) {
      return item.category.toLowerCase() === selectedCategory.toLowerCase();
    }

    return true;
  });

  return (
    <div className='container mx-auto px-4 py-6'>
      <h2 className='text-2xl font-semibold mb-6'>
        {searchQuery
          ? `Search Results for "${searchQuery}"`
          : selectedCategory && selectedCategory !== 'All Category'
          ? `Category: ${selectedCategory}`
          : 'All Products'}
      </h2>

      {filteredProducts.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
          {filteredProducts.map((item) => (
            <RecommendedCard key={item.id} data={item} />
          ))}
        </div>
      ) : (
        <p className='text-gray-500 text-center mt-10'>No products found.</p>
      )}
    </div>
  );
};

export default ProductsPage;

'use client';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import WishlistCard from '@/components/wishlist/WishlistCard';

const WishlistPage = () => {
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);

  return (
    <div className='container mx-auto px-4 py-10'>
      <h1 className='text-2xl font-bold mb-6 text-center'>My Wishlist ❤️</h1>

      {wishlistItems.length === 0 ? (
        <p className='text-center text-gray-500'>Your wishlist is empty.</p>
      ) : (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
          {wishlistItems.map((item) => (
            <WishlistCard key={item.id} data={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;

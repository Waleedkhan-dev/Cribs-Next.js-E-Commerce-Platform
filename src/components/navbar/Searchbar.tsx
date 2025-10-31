'use client';
import { useState, Fragment } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { setSearchQuery } from '@/redux/features/searchSlice';
import { setCategory } from '@/redux/features/categorySlice';
import { Input } from '../ui/input';
import { FaAngleDown, FaSearch } from 'react-icons/fa';

const Searchbar = () => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<string>('All Category');
  const router = useRouter();
  const dispatch = useDispatch();

  const categories = [
    'All Category',
    'Pregnancy & Postpartum',
    'Diapers and Wipes',
    'Infant',
    'Eat & Drink Supplies',
    'Baby Fashion',
    'Baby Out',
    'Toy and Study',
    'Stroller, Crib, Chair',
    'Washes & Bath',
    "Homeware's",
    'Clearance',
  ];

  // Handle text search
  const handleSearch = () => {
    if (query.trim() !== '') {
      dispatch(setSearchQuery(query.trim())); // Use search query
      dispatch(setCategory('All Category')); // Reset category filter
      router.push('/pages/allproducts');
      setSelectedCategory('All Category');
    }
  };

  // Pressing Enter also triggers search
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  // Handle category selection (disable text query)
  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setQuery(''); // Reset search query
    setOpen(false);
    dispatch(setSearchQuery('')); // Clear search in Redux
    dispatch(setCategory(category)); // Use category filter
    router.push('/pages/allproducts');
  };

  return (
    <Fragment>
      <div className='relative flex items-center bg-white rounded-4xl py-0 px-2 justify-between gap-2'>
        {/* Search Input */}
        <Input
          placeholder='Search...'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className='border-none outline-none shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none'
        />

        {/* Search Icon */}
        <span
          onClick={handleSearch}
          className='text-gray-500 cursor-pointer hover:text-gray-700 transition'
        >
          <FaSearch size={16} />
        </span>

        <div className='h-8 w-[1px] bg-gray-300 '></div>

        {/* Category Dropdown */}
        <div className='relative'>
          <button
            onClick={() => setOpen(!open)}
            className='flex items-center gap-2 text-gray-500 hover:text-gray-700 max-w-[130px]'
          >
            <span className='truncate block text-left'>{selectedCategory}</span>
            <FaAngleDown className='cursor-pointer flex-shrink-0' />
          </button>

          {open && (
            <ul className='absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto'>
              {categories.map((category) => (
                <li
                  key={category}
                  onClick={() => handleCategorySelect(category)}
                  className={`px-4 py-2 text-sm cursor-pointer truncate ${
                    selectedCategory === category
                      ? 'bg-gray-100 text-gray-800 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Fragment>
  );
};

export default Searchbar;

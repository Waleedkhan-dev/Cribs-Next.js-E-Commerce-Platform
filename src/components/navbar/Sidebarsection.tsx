'use client';
import { useState, useEffect, Fragment, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter, usePathname } from 'next/navigation';
import { setCategory } from '@/redux/features/categorySlice';
import { FaAngleDown } from 'react-icons/fa';
import { IoIosArrowForward, IoIosMenu } from 'react-icons/io';

const Sidebarsection = () => {
  const router = useRouter();
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const dispatch = useDispatch();

  const [open, setOpen] = useState(pathname === '/');

  useEffect(() => {
    setOpen(pathname === '/');
  }, [pathname]);

  const categories = [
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

  const handleCategoryClick = (category: string) => {
    dispatch(setCategory(category));
    router.push('/pages/allproducts');
    if (pathname !== '/') setOpen(false);
  };

  return (
    <Fragment>
      <div className='mt-4 relative' ref={dropdownRef}>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className='flex outline-none p-2 rounded-tl-[8px] rounded-tr-[8px] bg-[#05706c] justify-between items-center gap-12 w-[250px] cursor-pointer'
        >
          <span className='font-bold text-lg'>
            <IoIosMenu className='text-white' />
          </span>
          <p className='text-white'>List Category</p>
          <span>
            <FaAngleDown
              className={`text-white transition-transform duration-300 ${
                open ? 'rotate-180' : 'rotate-0'
              }`}
            />
          </span>
        </button>

        {open && (
          <div className='bg-white shadow-md h-[60vh] overflow-y-scroll rounded-b-lg w-[250px] border border-gray-200 absolute z-[50]'>
            <p className='px-4 py-2 font-semibold text-red-400'>Sale 40% OFF</p>
            <div className='h-[1px] bg-gray-200 my-1'></div>

            {categories.map((item, i) => (
              <div
                key={i}
                onClick={() => handleCategoryClick(item)}
                className=' py-2 text-gray-900 hover:bg-gray-100 flex justify-between items-center px-4 cursor-pointer'
              >
                <p> {item}</p>
                <span>
                  <IoIosArrowForward className='text-black' />
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default Sidebarsection;

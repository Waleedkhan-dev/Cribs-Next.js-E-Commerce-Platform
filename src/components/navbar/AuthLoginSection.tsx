'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { CgProfile } from 'react-icons/cg';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { Heart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { logout } from '@/redux/features/userSlice';

const AuthLoginSection: React.FC = () => {
  const [profileOpen, setProfileOpen] = useState(false);
  const dispatch = useDispatch();

  const router = useRouter();
  const wishlistCount = useSelector(
    (state: RootState) => state.wishlist.items.length
  );
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { username, isAuthenticated } = useSelector(
    (state: RootState) => state.user
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      const res = await axios.post(
        '/api/logout',
        {},
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true,
        }
      );

      // Delete cookie
      document.cookie = 'token=; Max-Age=0; path=/;';

      if (res.status === 200) {
        dispatch(logout());
        router.push('/pages/login');
        router.refresh();
      } else {
        console.error('Logout failed');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleWishlistClick = () => {
    if (!username) {
      alert('Please log in to access your wishlist.');
      router.push('/pages/login');
      return;
    }
    router.push('/pages/wishlist');
  };

  return (
    <div className='relative' ref={dropdownRef}>
      <div className='flex items-center'>
        <div className='flex items-center justify-between gap-2 sm:gap-3 md:gap-4'>
          <Link
            href='/pages/wishlist'
            onClick={handleWishlistClick}
            className='relative flex items-center cursor-pointer justify-center h-[26px] w-[26px] sm:h-[28px] sm:w-[28px] md:h-[30px] md:w-[30px] rounded-full bg-white text-black'
          >
            <Heart className='text-black' size={16} />
            {wishlistCount > 0 && (
              <div className='absolute -top-1 -right-1 bg-black text-white text-[9px] sm:text-[10px] font-semibold rounded-full h-[14px] w-[14px] sm:h-[16px] sm:w-[16px] flex items-center justify-center'>
                {isAuthenticated ? wishlistCount : 0}
              </div>
            )}
          </Link>

          <div
            className='bg-white flex relative items-center justify-center h-[26px] w-[26px] sm:h-[28px] sm:w-[28px] md:h-[30px] md:w-[30px] rounded-full cursor-pointer'
            onClick={() => username && setProfileOpen((prev) => !prev)}
          >
            <CgProfile
              size={14}
              className='sm:w-[15px] sm:h-[15px] md:w-[16px] md:h-[16px]'
            />

            {profileOpen && username && (
              <div className='absolute right-0 mt-24 sm:mt-26 md:mt-28 w-24 sm:w-26 md:w-28 ml-12 bg-white shadow-lg rounded-lg overflow-hidden z-50'>
                <Link
                  href='/pages/profile'
                  className='block px-3 py-2 text-gray-700 hover:bg-gray-100 text-xs sm:text-sm'
                >
                  Profile
                </Link>
                <div
                  onClick={handleLogout}
                  className='block px-3 py-2 text-red-500 hover:bg-gray-100 text-xs sm:text-sm cursor-pointer'
                >
                  Logout
                </div>
              </div>
            )}
          </div>
        </div>

        <div className='ml-2 sm:ml-3 md:ml-4 hidden sm:block'>
          <h1 className='font-inter font-normal text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16.5px] uppercase text-white'>
            WELCOME
          </h1>

          {isAuthenticated ? (
            <p className='text-white font-inter font-bold text-[12px] sm:text-[13px] md:text-[14px] uppercase truncate max-w-[80px] sm:max-w-[100px] md:max-w-none'>
              {username}
            </p>
          ) : (
            <div className='flex items-center'>
              <Link
                href='/pages/login'
                className='text-white font-inter font-bold text-[12px] sm:text-[13px] md:text-[14px] uppercase'
              >
                LOG IN
              </Link>
              <span className='text-white mx-1 font-inter font-bold text-[12px] sm:text-[13px] md:text-[14px] uppercase'>
                /
              </span>
              <Link
                href='/pages/register'
                className='text-white font-inter font-bold text-[12px] sm:text-[13px] md:text-[14px] uppercase'
              >
                REGISTER
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthLoginSection;

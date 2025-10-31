'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { IoArrowForwardOutline } from 'react-icons/io5';
import profile from '../../../../public/articals/profile.jpg';
import { useState } from 'react';
import AccountInfo from '@/components/profile/AccountInfo';
import MyOrders from '@/components/profile/MyOrders';
import MyAddress from '@/components/profile/MyAddress';
import ChangePassword from '@/components/profile/ChangePassword';
import Container from '@/components/Container';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

const ProfilePage = () => {
  const [activeSection, setActiveSection] = useState('Account Info');
  const { username, email } = useSelector((state: RootState) => state.user);
  const menuItems = [
    { name: 'Account Info' },
    { name: 'My Orders' },
    { name: 'My Address' },
    { name: 'Change Password' },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'My Orders':
        return <MyOrders />;
      case 'My Address':
        return <MyAddress />;
      case 'Change Password':
        return <ChangePassword />;
      default:
        return <AccountInfo />;
    }
  };

  return (
    <div className='bg-gray-50'>
      <Container>
        <div
          className='
          bg-white min-h-screen 
          grid grid-cols-1 rounded lg:grid-cols-[25%_75%] 
          gap-4 md:gap-6 lg:gap-0 
          p-4 sm:p-6 md:p-8
        '
        >
          <div
            className='
            bg-white p-4 sm:p-6 
            flex flex-col items-center 
             
          '
          >
            <Image
              src={profile}
              alt='Profile'
              width={140}
              height={140}
              className='rounded mb-4 sm:mb-6 object-cover'
            />

            <div className='text-start mb-6'>
              <h2 className='text-base sm:text-lg font-semibold'>
                {username || 'Loading...'}
              </h2>
              <p className='text-gray-500 text-sm sm:text-[15px]'>{email}</p>
            </div>

            <div className='w-full flex flex-col items-center gap-3 sm:gap-4'>
              {menuItems.map((item) => {
                const isActive = activeSection === item.name;
                return (
                  <Button
                    key={item.name}
                    onClick={() => setActiveSection(item.name)}
                    className={`
                    w-full sm:w-[80%] gap-4 justify-between px-4 py-2 sm:py-3
                    rounded-lg text-sm sm:text-base font-medium
                    transition-all duration-300
                    ${
                      isActive
                        ? 'bg-aqua text-white font-semibold shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-aqua hover:text-white'
                    }
                  `}
                  >
                    {item.name}
                    <IoArrowForwardOutline
                      className={`transition-transform duration-300 ${
                        isActive ? 'translate-x-1' : ''
                      }`}
                    />
                  </Button>
                );
              })}
            </div>
          </div>

          <div
            className='
             
            p-4 sm:p-6 md:p-8 
            w-full 
          '
          >
            {renderSection()}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ProfilePage;

'use client';
import { useState } from 'react';
import { FaAngleDown } from 'react-icons/fa';
import Link from 'next/link';

const ProductHome = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };
  interface MenuItem {
    title: string;
    links: { name: string; href: string }[];
  }

  const menuItems: MenuItem[] = [
    {
      title: 'Home',
      links: [
        { name: 'About Us', href: '/pages/about' },
        { name: 'Leadership', href: '/pages/leadership' },
        { name: 'My Account', href: '/pages/profile' },
      ],
    },
    {
      title: 'Pages',
      links: [
        { name: 'Cart Section', href: '/pages/cart' },
        { name: 'wishlist Section', href: '/pages/wishlist' },
        { name: 'Checkout ', href: '/pages/' },
      ],
    },
    {
      title: 'Products',
      links: [
        { name: 'All Products', href: '/pages/allproducts' },
        { name: 'wishlist Section', href: '/pages/wishlist' },
        { name: 'Best Sellers', href: '/products/best' },
      ],
    },
  ];

  return (
    <div className='relative'>
      <div className='flex justify-between items-center gap-12'>
        {menuItems.map((menu) => (
          <div key={menu.title} className='relative'>
            <button
              onClick={() => toggleMenu(menu.title)}
              className='flex items-center justify-center gap-1 text-white font-inter text-[14px] leading-[21px]'
            >
              {menu.title}
              <FaAngleDown size={12} className='mt-1' />
            </button>

            {openMenu === menu.title && (
              <div className='absolute left-0 mt-2 w-40 bg-white rounded-lg shadow-lg py-2 z-50'>
                {menu.links.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className='block px-4 py-2 text-gray-800 hover:bg-gray-100 text-sm'
                    onClick={() => setOpenMenu(null)}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductHome;

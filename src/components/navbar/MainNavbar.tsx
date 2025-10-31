'use client';
import { Fragment, useState } from 'react';
import Container from '../Container';
import Image from 'next/image';
import Link from 'next/link';
import logo from '../../../public/images/naveye.png';
import Searchbar from './Searchbar';
import AuthLoginSection from './AuthLoginSection';
import CartSection from './CartSection';
import Sidebarsection from './Sidebarsection';
import ProductHome from './ProductHome';
import AuthAdress from './AuthAdress';
import CountryLanguageSection from './CountryLanguageSection';
import { IoIosArrowForward, IoIosMenu, IoMdClose } from 'react-icons/io';

const MainNavbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <Fragment>
      <div className='bg-aqua w-full'>
        <Container>
          <div className='hidden lg:flex upper_section justify-between gap-2 items-center'>
            <div>
              <Link href={'/'}>
                <Image src={logo} alt='logo' width={100} height={100} />
              </Link>
            </div>
            <div className='search_bar_section w-[30%]'>
              <Searchbar />
            </div>
            <div className='flex justify-between items-center gap-4'>
              <div>
                <AuthLoginSection />
              </div>
              <div>
                <CartSection />
              </div>
            </div>
          </div>

          <div className='flex lg:hidden justify-between items-center '>
            <div className='flex items-center gap-3'>
              <button
                onClick={toggleMobileMenu}
                className='text-white p-2 hover:bg-white/10 rounded-lg transition-colors'
                aria-label='Toggle menu'
              >
                {mobileMenuOpen ? (
                  <IoMdClose size={28} />
                ) : (
                  <IoIosMenu size={28} />
                )}
              </button>

              <Link href={'/'}>
                <Image src={logo} alt='logo' width={80} height={80} />
              </Link>
            </div>

            <div className='flex items-center gap-2'>
              <AuthLoginSection />
              <CartSection />
            </div>
          </div>

          <div className='lg:hidden pb-3'>
            <Searchbar />
          </div>
        </Container>

        {mobileMenuOpen && (
          <div
            className='fixed inset-0 bg-black/50 z-[997] lg:hidden'
            onClick={toggleMobileMenu}
          />
        )}

        <div
          className={`fixed top-0 left-0 h-full w-[280px] bg-white shadow-2xl z-[998] transform transition-transform duration-300 ease-in-out lg:hidden ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className='h-full overflow-y-auto'>
            <div className='bg-aqua p-4 flex justify-between items-center'>
              <h2 className='text-white font-bold text-lg'>Menu</h2>
              <button
                onClick={toggleMobileMenu}
                className='text-white p-1 hover:bg-white/10 rounded'
              >
                <IoMdClose size={24} />
              </button>
            </div>

            <div className='p-4 space-y-6'>
              <div className='pb-4 '>
                <h3 className='text-sm font-semibold text-gray-700 mb-3'>
                  Settings
                </h3>
                <CountryLanguageSection textColor='text-gray-700' bordered />
              </div>

              <div className='pb-4  border-gray-200'>
                <h3 className='text-sm font-semibold text-gray-700 mb-3'>
                  Categories
                </h3>
                <div onClick={toggleMobileMenu}>
                  <Sidebarsection />
                </div>
              </div>

              <div className='pb-4 border-gray-200'>
                <h3 className='text-sm font-semibold text-gray-700 mb-3'>
                  Navigation
                </h3>
                <div>
                  <MobileProductHome onLinkClick={toggleMobileMenu} />
                </div>
              </div>

              <div>
                <h3 className='text-sm font-semibold text-gray-700 mb-3'>
                  Contact
                </h3>
                <div className='flex justify-center'>
                  <AuthAdress />
                </div>
              </div>
            </div>
          </div>
        </div>

        <Container>
          <div className='hidden lg:flex flex-wrap  justify-between items-center gap-4'>
            <div className='flex flex-wrap items-center gap-6'>
              <Sidebarsection />
              <ProductHome />
            </div>

            <div className='flex items-center gap-4 md:gap-6'>
              <AuthAdress />
              <CountryLanguageSection textColor='text-white' />
            </div>
          </div>
        </Container>
      </div>
    </Fragment>
  );
};

const MobileProductHome = ({ onLinkClick }: { onLinkClick?: () => void }) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const menuItems = [
    {
      title: 'Home',
      links: [
        { name: 'Main Home', href: '/' },
        { name: 'Recommended Section', href: '/' },
        { name: 'Clearance Sale', href: '/' },
      ],
    },
    {
      title: 'Pages',
      links: [
        { name: 'About Us', href: '/pages/about' },
        { name: 'Contact', href: '/pages/contact' },
        { name: 'My Account', href: '/pages/profile' },
      ],
    },
    {
      title: 'Products',
      links: [
        { name: 'All Products', href: '/pages/allproducts' },
        { name: 'New Arrivals', href: '/pages/leadership' },
        { name: 'Best Sellers', href: '/products/best' },
      ],
    },
  ];

  return (
    <div className='space-y-2'>
      {menuItems.map((menu) => (
        <div key={menu.title}>
          <button
            className='w-full flex items-center justify-between p-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors'
            onClick={() => toggleMenu(menu.title)}
          >
            <span className='font-medium'>{menu.title}</span>
            <span
              className={`transform transition-transform ${
                openMenu === menu.title ? 'rotate-90' : ''
              }`}
            >
              <IoIosArrowForward />
            </span>
          </button>

          {openMenu === menu.title && (
            <div className='ml-4 mt-1 space-y-1'>
              {menu.links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={onLinkClick}
                  className='block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-aqua rounded transition-colors'
                >
                  {link.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default MainNavbar;

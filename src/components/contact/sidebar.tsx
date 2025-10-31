'use client';
import { Instagram } from 'lucide-react';
import Image from 'next/image';
import { Fragment } from 'react';
import { FaPinterestP, FaTwitter } from 'react-icons/fa';
import { TiSocialFacebook } from 'react-icons/ti';
import conatct from '../../../public/footer/contact.png';

const Sidebar = () => {
  const icons = [
    { id: 1, icon: <FaTwitter size={18} />, label: 'Twitter' },
    { id: 2, icon: <TiSocialFacebook size={18} />, label: 'Facebook' },
    { id: 3, icon: <Instagram size={18} />, label: 'Instagram' },
    { id: 4, icon: <FaPinterestP size={18} />, label: 'Pinterest' },
  ];

  // Function to open WhatsApp chat
  const handleWhatsApp = (phone: string) => {
    const formattedPhone = phone.replace(/\D/g, ''); // remove non-digits
    window.open(`https://wa.me/${formattedPhone}`, '_blank');
  };

  return (
    <Fragment>
      <div className='bg-[#F7F9FC] p-6 space-y-10 max-w-md mx-auto'>
        {/* United States */}
        <div className='space-y-3'>
          <h2 className='uppercase text-xs tracking-widest text-gray-500'>
            United States (Head Quarter)
          </h2>
          <p className='text-sm text-gray-700 mt-2'>
            152 Thatcher Road St, Mahattan, 10463, US
          </p>
          <p
            onClick={() => handleWhatsApp('+02538862516')}
            className='text-sm text-gray-700 mt-1 cursor-pointer hover:text-[#00B9AE]'
          >
            (+025) 3886 25 16
          </p>
          <a
            href='mailto:hello@swattechmart.com'
            className='text-sm text-[#00B9AE] mt-1 cursor-pointer hover:underline block'
          >
            hello@swattechmart.com
          </a>
        </div>

        {/* United Kingdom */}
        <div className='space-y-3'>
          <h2 className='uppercase text-xs tracking-widest text-gray-500'>
            United Kingdom (Branch)
          </h2>
          <p className='text-sm text-gray-700 mt-2'>
            12 Buckingham Rd, Thornthwaite, HG3 4TY, UK
          </p>
          <p
            onClick={() => handleWhatsApp('+7188955350')}
            className='text-sm text-gray-700 mt-1 cursor-pointer hover:text-[#00B9AE]'
          >
            (+718) 895-5350
          </p>
          <a
            href='mailto:contact@swattechmart.co.uk'
            className='text-sm text-[#00B9AE] mt-1 cursor-pointer hover:underline block'
          >
            contact@swattechmart.co.uk
          </a>
        </div>

        {/* Social Icons */}
        <div className='flex items-center gap-4 pt-3'>
          {icons.map(({ id, icon, label }) => (
            <button
              key={id}
              aria-label={label}
              className='p-3 rounded-full bg-[#EDF0F7] hover:bg-[#00B9AE] text-gray-800 hover:text-white transition-colors duration-200'
            >
              {icon}
            </button>
          ))}
        </div>
      </div>

      <div className='mt-4'>
        <Image
          src={conatct}
          alt='Contact'
          className='rounded-xl w-full object-cover'
        />
      </div>
    </Fragment>
  );
};

export default Sidebar;

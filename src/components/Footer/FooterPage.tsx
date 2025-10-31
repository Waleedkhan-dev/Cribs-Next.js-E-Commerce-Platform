'use client';
import { FooterData } from '@/constant/footer';
import Link from 'next/link';
import Container from '../Container';
import { LiaTelegramPlane } from 'react-icons/lia';
import { IoMdFolderOpen } from 'react-icons/io';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import { FaPinterestP, FaApple, FaGooglePlay } from 'react-icons/fa';
import { toast } from 'react-toastify';
import CountryLanguageSection from '../navbar/CountryLanguageSection';
import Image from 'next/image';
import f1 from '../../../public/footer/f1.png';
import f2 from '../../../public/footer/f2.png';
import f3 from '../../../public/footer/f3.png';
import f4 from '../../../public/footer/f4.png';
import f5 from '../../../public/footer/f5.png';
import { TiSocialFacebook } from 'react-icons/ti';
import z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const FooterPage = () => {
  const SubscribeSchema = z.object({
    address: z
      .string()
      .nonempty('Please enter your email')
      .email()
      .max(40, 'Email not be more then 40 characters'),
  });
  type SubscribeFormData = z.infer<typeof SubscribeSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SubscribeFormData>({
    resolver: zodResolver(SubscribeSchema),
    mode: 'onChange',
  });

  const onSubmit = (data: SubscribeFormData) => {
    toast.success(`Subscribed successfully: ${data.address}`);
    reset();
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard');
    } catch (error) {
      toast.error('Copy failed, please try again.');
    }
  };

  const features = [
    { icon: <LiaTelegramPlane />, text: 'Free Shipping' },
    { text: '30 Days Money Back' },
    { text: '100% Authentic Products' },
    { icon: <IoMdFolderOpen />, text: 'Flexible Payment Option' },
  ];

  const icons = [
    { id: 1, icon: <Twitter size={18} />, label: 'Twitter' },
    { id: 2, icon: <TiSocialFacebook size={18} />, label: 'Facebook' },
    { id: 3, icon: <Instagram size={18} />, label: 'Instagram' },
    { id: 4, icon: <FaPinterestP size={18} />, label: 'Pinterest' },
  ];

  return (
    <div>
      <div className='bg-aqua py-4 mt-4 sm:py-10'>
        <Container>
          <div className='flex flex-col sm:flex-row flex-wrap justify-center sm:justify-between items-center text-white font-semibold gap-3 sm:gap-4 text-center sm:text-left'>
            {features.map((feature, index) => (
              <div
                key={index}
                className='flex flex-col sm:flex-row items-center gap-2 text-sm sm:text-base bg-[#00A8A8]/10 sm:bg-transparent p-2 sm:p-0 rounded-md w-full sm:w-auto'
              >
                {feature.icon && (
                  <span className='text-lg sm:text-xl'>{feature.icon}</span>
                )}
                <h1 className='text-[13px] sm:text-[15px]'>{feature.text}</h1>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <Container>
        <div className='py-8 sm:py-10'>
          <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-[repeat(5,1fr)] gap-8 px-4'>
            {FooterData.map((section, index) => (
              <div key={index}>
                <h3 className='font-semibold text-gray-800 mb-4'>
                  {section.title}
                </h3>
                <ul className='space-y-2'>
                  {section.links.map((link, idx) => (
                    <li key={idx}>
                      <Link
                        href={link.href}
                        className='text-sm text-gray-600 hover:text-[#00A8A8] transition-colors'
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className='p-2 w-full'>
              <h1 className='font-inter font-bold text-[18px] sm:text-[20px] text-[#000] text-start'>
                Subscribe & Get{' '}
                <span className='font-normal text-[#EB4227]'>10% OFF</span>
              </h1>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className='flex flex-col sm:flex-row border overflow-hidden rounded border-gray-300 bg-[#EDF0F7] items-start sm:items-center gap-2 w-full max-w-md'
              >
                <input
                  type='text'
                  placeholder='Enter your email'
                  {...register('address')}
                  className='flex-1 border-none  outline-none  bg-transparent px-4 py-2 rounded-lg w-full sm:w-auto'
                />
                <button
                  type='submit'
                  className='h-12 font-inter font-semibold px-4 text-[13px] leading-[22.1px] bg-[#00B9AE] text-white hover:bg-[#00a399]   w-full sm:w-auto'
                >
                  Subscribe
                </button>
              </form>

              {errors.address && (
                <p className='text-red-500 text-sm mt-1'>
                  {errors.address.message}
                </p>
              )}

              <p className='text-gray-600 text-sm mt-4'>
                By subscribing, you accept the{' '}
                <Link
                  href='/pages/pervacy-ploly'
                  className='border-b-[1px] text-black font-inter text-[13px] leading-[22.1px]'
                >
                  Privacy Policy
                </Link>
              </p>

              <div className='space-y-4 text-[13px] leading-[22.1px] font-inter text-gray-700 mt-4'>
                <div className='flex flex-col sm:flex-row sm:items-center gap-2'>
                  <h1 className='font-semibold'>Hotline 24/7:</h1>
                  <span
                    onClick={() => handleCopy('(+325) 3686 25 16')}
                    className='font-semibold text-aqua cursor-pointer hover:underline'
                  >
                    (+325) 3686 25 16
                  </span>
                </div>

                <div className='flex flex-col sm:flex-row sm:items-center gap-2'>
                  <h1 className='font-semibold'>Work Hours:</h1>
                  <span> Monday–Saturday: 9.00am – 5.00pm</span>
                </div>

                <div className='flex flex-col sm:flex-row sm:items-center gap-2'>
                  <h1 className='font-semibold'>Mail:</h1>
                  <span
                    onClick={() => handleCopy('contact@swatbabymall.com')}
                    className='text-[#000] cursor-pointer hover:underline'
                  >
                    contact@swatbabymall.com
                  </span>
                </div>
              </div>

              <div className='flex flex-wrap gap-3 mt-6'>
                {icons.map(({ id, icon, label }) => (
                  <button
                    key={id}
                    aria-label={label}
                    className='p-3 cursor-pointer rounded-full bg-[#EDF0F7] hover:bg-[#00B9AE] text-black hover:text-white transition-colors duration-200'
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <footer className='w-full mt-6 bg-white'>
          <div className='max-w-7xl mx-auto px-3 sm:px-6 md:px-8'>
            <div className='flex flex-col md:flex-row justify-between items-center py-6 gap-6 md:gap-4'>
              <div className='w-full md:w-auto flex justify-center md:justify-start'>
                <CountryLanguageSection textColor='text-black' bordered />
              </div>

              <div className='flex flex-wrap justify-center items-center gap-3 sm:gap-4 py-2 md:py-4'>
                <Image
                  src={f1}
                  alt='logo'
                  width={20}
                  height={20}
                  className='object-contain cursor-pointer'
                />
                <Image
                  src={f2}
                  alt='logo'
                  width={28}
                  height={28}
                  className='object-contain cursor-pointer'
                />
                <Image
                  src={f3}
                  alt='logo'
                  width={28}
                  height={28}
                  className='object-contain cursor-pointer'
                />
                <Image
                  src={f4}
                  alt='logo'
                  width={28}
                  height={28}
                  className='object-contain cursor-pointer'
                />
                <Image
                  src={f5}
                  alt='logo'
                  width={28}
                  height={28}
                  className='object-contain cursor-pointer'
                />
              </div>

              <div className='flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 w-full md:w-auto'>
                <h1 className='text-sm sm:text-base font-medium text-gray-700 text-center sm:text-left'>
                  Download App
                </h1>

                <div className='flex flex-wrap justify-center items-center gap-2 sm:gap-3'>
                  <div className='flex items-center gap-2 cursor-pointer bg-black text-white px-3 py-2 rounded-lg hover:bg-gray-800 transition w-[140px] justify-center'>
                    <FaApple className='text-base sm:text-lg' />
                    <span className='text-xs sm:text-sm font-medium'>
                      App Store
                    </span>
                  </div>

                  <div className='flex items-center gap-2 cursor-pointer bg-black text-white px-3 py-2 rounded-lg hover:bg-gray-800 transition w-[140px] justify-center'>
                    <FaGooglePlay className='text-base sm:text-lg' />
                    <span className='text-xs sm:text-sm font-medium'>
                      Google Play
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className='text-center text-gray-500 text-xs sm:text-sm py-4 border-t border-gray-200 leading-snug'>
              © {new Date().getFullYear()}{' '}
              <span className='font-semibold text-black'>Shawonetc3</span> — All
              Rights Reserved
            </div>
          </div>
        </footer>
      </Container>
    </div>
  );
};

export default FooterPage;

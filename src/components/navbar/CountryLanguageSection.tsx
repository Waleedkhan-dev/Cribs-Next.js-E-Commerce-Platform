'use client';

import { Fragment, useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { FaAngleDown } from 'react-icons/fa';

interface CountryLanguageSectionProps {
  textColor?: string;
  bordered?: boolean;
}

const CountryLanguageSection = ({
  textColor = 'text-white',
  bordered = false,
}: CountryLanguageSectionProps) => {
  const [selectedCountry, setSelectedCountry] = useState('PAK');
  const [selectedLanguage, setSelectedLanguage] = useState('EN');

  const [countryOpen, setCountryOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const countryRef = useRef<HTMLDivElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);

  // const flagMap: Record<string, string> = {
  //   EN: '/flags/us.png',
  //   UR: '/flags/pk.png',
  //   HI: '/flags/in.png',
  // };

  const languageLabels: Record<string, string> = {
    EN: 'English',
    UR: 'Urdu',
    HI: 'Hindi',
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        countryRef.current &&
        !countryRef.current.contains(event.target as Node)
      ) {
        setCountryOpen(false);
      }
      if (
        languageRef.current &&
        !languageRef.current.contains(event.target as Node)
      ) {
        setLanguageOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <Fragment>
      <div
        className={`flex items-center justify-center gap-3 md:gap-6 ${textColor}`}
      >
        <div
          ref={countryRef}
          className={`relative flex items-center justify-center ${
            bordered ? 'border h-14  border-gray-300 rounded-md px-4 py-2' : ''
          }`}
        >
          <button
            onClick={() => setCountryOpen(!countryOpen)}
            className='flex items-center gap-1 cursor-pointer font-inter font-semibold text-[14px]'
          >
            {selectedCountry} <FaAngleDown size={14} />
          </button>

          {countryOpen && (
            <div className='absolute top-full left-0 mt-1 w-40 bg-white text-black rounded-lg shadow-md z-10'>
              {['PAK', 'USA', 'IND'].map((country) => (
                <div
                  key={country}
                  onClick={() => {
                    setSelectedCountry(country);
                    setCountryOpen(false);
                  }}
                  className='px-4 py-4 cursor-pointer '
                >
                  {country === 'PAK'
                    ? 'Pakistan'
                    : country === 'USA'
                    ? 'United States'
                    : 'India'}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className='h-6 w-[1px] bg-gray-300 opacity-60'></div>

        <div
          ref={languageRef}
          className={`relative flex items-center justify-center ${
            bordered ? 'border border-gray-300 rounded-md px-4 py-2' : ''
          }`}
        >
          <button
            onClick={() => setLanguageOpen(!languageOpen)}
            className='flex items-center gap-2 focus:outline-none cursor-pointer'
          >
            <div className='flex items-center justify-center w-[40px] h-[40px] rounded-full bg-white shadow-md'>
              {/* <Image
                src={flagMap[selectedLanguage]}
                alt={selectedLanguage}
                width={28}
                height={28}
                className='rounded-full'
              /> */}
            </div>
            <span className='uppercase text-sm font-semibold'>
              {selectedLanguage}
            </span>
            <FaAngleDown size={14} />
          </button>

          {languageOpen && (
            <div className='absolute top-full right-0 mt-1 w-40 bg-white text-black rounded-lg shadow-md z-10'>
              {(['EN', 'UR', 'HI'] as const).map((lang) => (
                <div
                  key={lang}
                  onClick={() => {
                    setSelectedLanguage(lang);
                    setLanguageOpen(false);
                  }}
                  className='flex items-center gap-2 px-2 py-2 cursor-pointer hover:bg-gray-100'
                >
                  {/* <Image
                    src={flagMap[lang]}
                    alt={lang}
                    width={24}
                    height={24}
                    className='rounded-full'
                  /> */}
                  <span className='text-sm font-medium'>
                    {languageLabels[lang]}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Fragment>
  );
};

export default CountryLanguageSection;

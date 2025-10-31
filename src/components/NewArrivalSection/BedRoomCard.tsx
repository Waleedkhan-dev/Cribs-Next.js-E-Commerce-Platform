import Image from 'next/image';
import baycare from '../../../public/newarrival/bedbab.png';
import baybayToy from '../../../public/newarrival/toy.png';
import Link from 'next/link';

const BedRoomCard = () => {
  return (
    <div className=''>
      <div className='grid grid-cols-1 rounded sm:grid-cols-2 gap-4 w-full'>
        <div className='relative h-[22vh] sm:h-[20vh] flex justify-between rounded-xl items-center bg-[#5F81A2] overflow-hidden'>
          <div className='z-10 px-4 text-white flex flex-col justify-center items-start sm:items-start'>
            <div className='flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-2'>
              <h1 className='font-inter font-bold text-[14px] sm:text-[15px] text-white'>
                OKO{' '}
                <span className='font-inter font-normal text-[12px] sm:text-[15px] text-white/75 block'>
                  Beeze <br /> Baby Carrier
                </span>
              </h1>
            </div>

            <div className='flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2 mt-2'>
              <p className='font-inter uppercase font-medium text-[10px] sm:text-[10px] text-white/80'>
                Price just
              </p>
              <h1 className='font-inter font-bold text-[20px] sm:text-[25px] leading-[40px] sm:leading-[54px]'>
                $169
              </h1>
            </div>
          </div>

          <div className='absolute w-full h-full'>
            <Image
              src={baycare}
              alt='Baby Carrier'
              fill
              className='object-cover object-right'
              priority
            />
          </div>
        </div>

        <div className='relative h-[25vh] sm:h-[20vh] flex justify-center rounded-xl items-center bg-[#92A09B] overflow-hidden'>
          <div className='relative w-[60px] sm:w-[80px] h-full flex-shrink-0'>
            <Image
              src={baybayToy}
              alt='Balance Bike'
              fill
              className='object-cover object-bottom-left'
              priority
            />
          </div>

          <div className='z-10 px-4 text-white flex flex-col justify-center items-start sm:items-start'>
            <div className='flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2 text-lg font-semibold'>
              <p className='text-[13px] sm:text-[14px]'>
                Kindergo <br /> Uniq Balance Bike
              </p>
            </div>

            <div className='mt-2'>
              <Link
                href='/get'
                className='border-b-[1px] text-textcolor border-black text-[12px] sm:text-[14px]'
              >
                Shop Now!
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BedRoomCard;

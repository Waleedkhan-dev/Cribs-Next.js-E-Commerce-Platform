import Image from 'next/image';
import babaycard from '../../../public/newarrival/babycard.png';
import mano from '../../../public/newarrival/mano.png';
import cart from '../../../public/newarrival/card1.png';

const FeedCards = () => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
      <div
        className='h-[25vh] sm:h-[20vh] w-full bg-cover bg-center rounded-xl flex flex-col items-end justify-end p-4'
        style={{ backgroundImage: `url(${babaycard.src})` }}
      >
        <div className='flex flex-col items-center justify-center gap-4 text-center'>
          <div className='bg-white rounded-2xl flex items-center justify-center p-2'>
            <Image src={mano} alt='Baby Toy' width={40} height={40} />
          </div>

          <h1 className='font-inter text-start font-semibold text-[16px] sm:text-[18px] leading-[20px] sm:leading-[22px] text-white'>
            Baby High <br /> Chair
          </h1>
        </div>
      </div>

      <div className='h-[25vh] sm:h-[20vh] py-2   relative w-full rounded-xl bg-[#89BFBE] flex flex-col items-center justify-center p-4'>
        <div className='flex flex-col items-center justify-center  text-center'>
          <h1 className='font-inter font-semibold text-[16px] sm:text-[18px] leading-[20px] sm:leading-[22px] text-white'>
            Mealtime <span className='font-normal text-white'>essentials</span>
          </h1>

          <div className='flex items-center justify-center'>
            <Image
              src={cart}
              alt='Cart'
              width={250}
              height={300}
              className='object-contain'
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedCards;

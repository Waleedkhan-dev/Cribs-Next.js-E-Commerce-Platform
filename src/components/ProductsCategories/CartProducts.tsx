import Image from 'next/image';
import Link from 'next/link';
import { Product } from './ProductsCategories';

const CartProducts = ({ product }: { product: Product }) => {
  return (
    <Link
      href={`/pages/category/${product.name
        .toLowerCase()
        .replace(/\s+/g, '-')}`}
      className='flex flex-col items-center text-center cursor-pointer'
    >
      <div className='w-[90px] h-[90px] bg-[#E0F4F4] relative flex justify-center items-center rounded-full overflow-hidden'>
        <Image
          src={product.image}
          alt={product.name}
          width={30}
          height={30}
          className='object-contain'
        />
      </div>
      <p className='mt-2 font-inter font-bold text-[14px] leading-[21px] text-textcolor'>
        {product.name}
      </p>
    </Link>
  );
};

export default CartProducts;

'use client';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from '@/redux/features/cartSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { RecommendedData } from '@/constant/RecommendedData';
import { Fragment, useState } from 'react';
import Link from 'next/link';
import gift from '../../../../../public/images/gift.png';
import details from '../../../../../public/images/detailsimg.png';
import { ShipIcon } from 'lucide-react';
import { TiSocialFacebook } from 'react-icons/ti';
import { FaHeart, FaShareAlt, FaTwitter, FaYoutube } from 'react-icons/fa';
import { IoLogoInstagram } from 'react-icons/io';
import { RootState } from '@/redux/store';
import {
  addToWishlist,
  removeFromWishlist,
} from '@/redux/features/wishlistSlice';
import { Item } from '@radix-ui/react-dropdown-menu';

export default function ProductDetails() {
  const [selectedSize, setSelectedSize] = useState<string>('128GB');
  const [copied, setCopied] = useState<boolean>(false);
  const [selectedColor, setSelectedColor] = useState<string>('Midnight Blue');
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((i) => i.id === Item.id);
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const { id } = useParams();

  const product = RecommendedData.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    return (
      <div className='text-center py-20 text-gray-500 text-lg'>
        Product not found 😔
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success('🛒 Product added to cart!');
  };

  const handleIncrease = () => {
    dispatch(increaseQuantity(product.id));
  };
  const handleDecrease = () => {
    if (product?.quantity === 1) {
      dispatch(removeFromCart(product.id));
      toast.info('Removed from cart!');
    } else {
      dispatch(decreaseQuantity(product.id));
    }
  };
  const handleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(Item.id));
      toast.info('Removed from wishlist!');
    } else {
      dispatch(addToWishlist(Item));
      toast.success('❤️ Added to wishlist!');
    }
  };
  const quantity = useSelector(
    (state) =>
      state.cart.items.find((item) => item.id === product.id)?.quantity || 1
  );
  const relatedProducts = RecommendedData.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  const colors = [
    { name: 'Midnight Blue', image: product.images[0], price: 569.0 },
    { name: 'Silver', image: product.images[1], price: 599.0 },
    { name: 'Black', image: product.images[2], price: 599.0 },
  ];

  const icons = [
    { id: 1, icon: <FaTwitter size={18} />, label: 'Twitter' },
    { id: 2, icon: <TiSocialFacebook size={18} />, label: 'Facebook' },
    { id: 3, icon: <IoLogoInstagram size={18} />, label: 'Instagram' },
    { id: 4, icon: <FaYoutube size={18} />, label: 'YouTube' },
  ];

  const sizes = ['8sm', '128LG', '256XL', '512XXL'];
  const totalPrice =
    colors.find((c) => c.name === selectedColor)?.price || 569.0;
  const handleCopied = (text: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error('Failed to copy:', err);
      });
  };
  return (
    <Fragment>
      <div className='p-4 md:p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-[35%_40%_25%] gap-6 lg:gap-4 bg-white rounded-xl'>
        <div className='w-full'>
          <div className='relative flex justify-center items-center bg-gray-50 rounded-lg p-6 mb-4'>
            <span className='absolute left-4 top-4 bg-white text-[#00B9AE] px-3 py-1 rounded-full text-sm font-medium'>
              New
            </span>
            <Image
              src={product.images[selectedImage]}
              alt={product.title}
              width={400}
              height={400}
              className='object-contain rounded-lg'
            />
          </div>
          <div className='flex gap-3 justify-center'>
            {product.images.slice(0, 3).map((img, index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`border-2 rounded-lg p-2 cursor-pointer transition ${
                  selectedImage === index
                    ? 'border-[#00B9AE]'
                    : 'border-gray-200'
                }`}
              >
                <Image
                  src={img}
                  alt={`View ${index + 1}`}
                  width={80}
                  height={80}
                  className='object-contain'
                />
              </div>
            ))}
          </div>
        </div>

        <div className='w-full flex flex-col'>
          <h1 className='text-2xl md:text-3xl font-bold mb-2'>
            {product.title}
          </h1>
          <div className='flex items-center gap-3 mb-4'>
            <span className='text-3xl font-bold text-gray-900'>
              ${totalPrice.toFixed(2)}
            </span>
            <span className='text-xl text-gray-400 line-through'>
              ${product.oldPrice}
            </span>
          </div>

          <ul className='text-sm text-gray-600 mb-6 space-y-2'>
            <li>• Intel Core i700 Series Supports 13th/14th Gen Intel Core</li>
            <li>• DDR5 Compatible - Up to 7200+ MHz (OC) X.M.P. 3.0</li>
            <li>• Commanding Lower PCIe 5.0 19x+ Prme WiFi 6E Module</li>
          </ul>

          <div className='flex items-center gap-4 mb-6'>
            <span className='bg-green-100 text-green-700 px-3 py-1 rounded text-sm font-medium'>
              FREE SHIPPING
            </span>
            <span className='bg-red-100 text-red-700 px-3 py-1 rounded text-sm font-medium'>
              SALE 50%
            </span>
          </div>

          <div className='mb-6'>
            <div className='flex items-center gap-2 mb-3'>
              <h3 className='font-semibold text-gray-800'>COLOR:</h3>
              <span className='text-gray-600'>{selectedColor}</span>
            </div>
            <div className='flex flex-wrap gap-3'>
              {colors.map((color, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedColor(color.name)}
                  className={`flex items-center gap-3 p-3 border-2 rounded-lg cursor-pointer transition ${
                    selectedColor === color.name
                      ? 'border-[#00B9AE] bg-[#f0fffe]'
                      : 'border-gray-200'
                  }`}
                >
                  <Image
                    src={color.image}
                    alt={color.name}
                    width={50}
                    height={50}
                    className='rounded-lg'
                  />
                  <div>
                    <p className='text-sm font-medium'>{color.name}</p>
                    <p className='text-sm font-bold'>
                      ${color.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className='mb-6'>
            <div className='flex items-center gap-2 mb-3'>
              <h3 className='font-semibold text-gray-800'>MEMORY SIZE:</h3>
              <span className='text-gray-600'>{selectedSize}</span>
            </div>
            <div className='flex flex-wrap gap-3'>
              {sizes.map((size, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-2 rounded-lg border-2 font-medium transition ${
                    selectedSize === size
                      ? 'border-[#00B9AE] bg-[#f0fffe] text-[#00B9AE]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {product.promotion && (
            <div className='bg-[#FFF6EE] rounded-lg p-4 mb-6 border border-orange-200'>
              <div className='flex items-start gap-3'>
                <Image
                  src={gift}
                  alt='Gift'
                  width={60}
                  height={60}
                  className='object-contain'
                />
                <div className='text-sm text-gray-800'>
                  {product?.promotion?.offers.map((offer, i) => (
                    <p key={i} className='mb-1'>
                      • {offer}
                    </p>
                  ))}
                  <p className='text-xs text-gray-500 mt-2'>
                    Promotion will expire in {product.promotion.expiry}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className='flex items-center gap-2 mb-4'>
            <span className='font-semibold'>SKU:</span>
            <span className='text-gray-600'>4852318289</span>
          </div>

          <div className='flex items-center gap-2 mb-6'>
            <span className='font-semibold'>CATEGORY:</span>
            <span className='text-gray-600'>{product.category}</span>
          </div>

          <div className='flex items-center gap-2 mb-4'>
            <span className='font-semibold'>BRAND:</span>
            <span className='text-gray-600'>Babay Product</span>
          </div>

          <div className='flex items-center gap-3'>
            {icons.map(({ id, icon, label }) => (
              <button
                key={id}
                aria-label={label}
                className='p-3 rounded-full bg-gray-100 hover:bg-[#00B9AE] hover:text-white transition-colors duration-200'
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        <div className='w-full'>
          <div className='bg-white border border-gray-200 rounded-lg p-6 sticky top-4'>
            <div className='mb-6'>
              <h2 className='text-2xl font-bold text-gray-900 mb-2'>
                ${totalPrice.toFixed(2)}
              </h2>
              <div className='flex items-center gap-2 mb-2'>
                <Image
                  src='/images/affirm.png'
                  alt='Affirm'
                  width={60}
                  height={20}
                  className='object-contain'
                />
                <span className='text-sm text-gray-600'>
                  or 12 Months{' '}
                  <Link href='#' className='text-blue-600'>
                    See more
                  </Link>
                </span>
              </div>
              <p className='text-sm font-medium text-green-600'>✓ In stock</p>
            </div>

            <div className='mb-6'>
              <h3 className='font-semibold mb-3'>Quantity</h3>
              <div className='flex items-center border border-gray-300 rounded-lg w-fit'>
                <button
                  onClick={handleDecrease}
                  className='px-4 py-2 text-xl font-medium hover:bg-gray-100 transition'
                >
                  −
                </button>
                <span className='px-6 py-2 border-x border-gray-300 font-medium'>
                  {quantity}
                </span>
                <button
                  onClick={handleIncrease}
                  className='px-4 py-2 text-xl font-medium hover:bg-gray-100 transition'
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className='w-full bg-aqua curser-pointer text-white font-semibold py-3 rounded-lg mb-3 transition'
            >
              Add to cart
            </button>

            <Link href={'/pages/checkout'}>
              <button className='w-full bg-[#FFC439] hover:bg-[#f5b800] cursor-pointer text-gray-900 font-semibold py-3 rounded-lg mb-6 transition flex items-center justify-center gap-2'>
                <span>Buy with</span>
                <span className='font-bold'>PayPal</span>
              </button>
            </Link>

            <div className='border-t border-gray-200 pt-4 mb-4'>
              <button className='flex items-center gap-2 text-gray-700 hover:text-[#00B9AE] mb-3 transition'>
                <FaHeart size={18} />
                <span>Wishlist Added</span>
              </button>
              <button className='flex items-center gap-2 text-gray-700 hover:text-[#00B9AE] transition'>
                <FaShareAlt size={18} />
                <span>Compare</span>
              </button>
            </div>

            <div className='border-t border-gray-200 pt-4 mb-4'>
              <p className='text-xs text-gray-600 mb-2'>
                Guarantee safe checkout
              </p>
              <Image
                src={details}
                alt='Payment methods'
                width={250}
                height={40}
                className='object-contain'
              />
            </div>

            <div className='bg-gray-50 rounded-lg  p-4 mb-4'>
              <Link href={'/pages/allproducts'}>
                <button className='w-full cursor-pointer bg-[#00B9AE] hover:bg-[#009990] text-white font-semibold py-2 rounded-lg transition'>
                  Quick Order
                </button>
              </Link>
              <button
                onClick={() => handleCopied('+878 328 178')}
                className={`w-full border-2 cursor-pointer mt-4 ${
                  copied
                    ? 'border-[#00B9AE] bg-[#00B9AE] text-white'
                    : 'border-gray-300 hover:border-[#00B9AE]'
                } font-semibold py-2 rounded-lg transition`}
              >
                {copied ? 'Copied!' : '+878 328 178'}
              </button>
            </div>

            <div className='flex items-center gap-2 text-sm text-gray-600'>
              <ShipIcon size={20} />
              <span>Shipping from United States</span>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className='mt-12 px-4 md:px-6 lg:px-10'>
          <h2 className='text-xl font-bold mb-6 text-gray-900 uppercase tracking-wide'>
            Related Products
          </h2>
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
            {relatedProducts.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className='bg-white rounded-lg p-4 hover:shadow-md transition-all relative group'
              >
                {/* Discount Badge */}
                <div className='absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded'>
                  $
                  {(
                    parseFloat(item.oldPrice) - parseFloat(item.newPrice)
                  ).toFixed(2)}{' '}
                  OFF
                </div>

                <button className='absolute top-2 right-2 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity'>
                  <FaHeart
                    onClick={handleWishlist}
                    size={18}
                    className={`cursor-pointer transition-colors duration-300 ${
                      isInWishlist
                        ? 'fill-red-500 text-red-500'
                        : 'text-gray-400'
                    }`}
                  />
                </button>

                <Link href={`/pages/allproducts/${item.id}`}>
                  <div className='mb-4'>
                    <Image
                      src={item.images[0]}
                      alt={item.title}
                      width={200}
                      height={180}
                      className='object-contain mx-auto'
                    />
                  </div>

                  <h3 className='text-sm font-medium text-gray-800 mb-2 line-clamp-2 min-h-[40px]'>
                    {item.title}
                  </h3>

                  <div className='mb-3'>
                    <span className='text-lg font-bold text-gray-900'>
                      ${item.newPrice}
                    </span>
                    <span className='text-sm text-gray-400 line-through ml-2'>
                      ${item.oldPrice}
                    </span>
                  </div>

                  <div className='mb-2'>
                    <span className='inline-block bg-green-50 text-green-600 text-xs font-medium px-2 py-1 rounded'>
                      {typeof item.shipping === 'string' &&
                      item.shipping.toLowerCase() === 'free'
                        ? 'FREE SHIPPING'
                        : `SHIPPING ${item.shipping}`}
                    </span>
                  </div>

                  <div className='mb-3'>
                    <span className='inline-block bg-green-50 text-green-600 text-xs font-medium px-2 py-1 rounded'>
                      ✓ In stock
                    </span>
                  </div>

                  <div className='flex gap-2'>
                    {item.images.slice(0, 3).map((img, idx) => (
                      <div
                        key={idx}
                        className='w-8 h-8 rounded border border-gray-200 overflow-hidden'
                      >
                        <Image
                          src={img}
                          alt={`Color ${idx + 1}`}
                          width={32}
                          height={32}
                          className='object-contain'
                        />
                      </div>
                    ))}
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </Fragment>
  );
}

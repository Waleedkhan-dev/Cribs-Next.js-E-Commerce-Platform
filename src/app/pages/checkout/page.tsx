'use client';

import { Fragment, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { Product } from '@/types/product';
import CouponCode from '@/components/CouponCode';
import Container from '@/components/Container';

const checkoutSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  company: z.string().optional(),
  country: z.string().min(1, 'Country is required'),
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'Town/City is required'),
  state: z.string().min(1, 'State is required'),
  zip: z.string().min(1, 'ZIP code is required'),
  phone: z.string().min(1, 'Phone number is required'),
  email: z.string().email('Invalid email address'),
  additionalInfo: z.string().optional(),
});

type CheckoutFormType = z.infer<typeof checkoutSchema>;

const CheckoutPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormType>({
    resolver: zodResolver(checkoutSchema),
  });

  const { items } = useSelector((state: RootState) => state.cart);
  const [discount, setDiscount] = useState(0);
  const [showCoupon, setShowCoupon] = useState(false);

  const subtotal = items.reduce(
    (acc: number, item: Product) => acc + item.newPrice * item.quantity,
    0
  );

  const shipping = subtotal > 100 ? 0 : 10;
  const tax = +(subtotal * 0.08).toFixed(2); // 8% tax
  const discountAmount = subtotal * discount;
  const orderTotal = +(subtotal + shipping + tax - discountAmount).toFixed(2);
  const handleCouponApply = (discountRate: number) => {
    setDiscount(discountRate);
  };

  const onSubmit = (data: CheckoutFormType) => {
    console.log('Checkout Data:', data);
    console.log('Cart Items:', items);
    console.log('Applied Discount:', discount);
  };

  return (
    <Fragment>
      <Container>
        <h1 className='text-2xl font-semibold py-6 text-gray-800'>Checkout</h1>
        <div className='grid grid-cols-1 lg:grid-cols-[60%_40%] gap-10'>
          <div className='bg-white flex flex-col gap-6 shadow-md rounded-2xl p-6'>
            <div className='bg-gray-200 p-3 rounded '>
              <p>
                Returning Customer?{' '}
                <Link href='/pages/login' className='text-red-600'>
                  Click here to login
                </Link>
              </p>
            </div>
            <h2 className='text-2xl font-semibold mb-5 text-gray-800'>
              Billing Details
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-1'>
                    First Name <span className='text-red-500'>*</span>
                  </label>
                  <Input
                    placeholder='Enter first name'
                    {...register('firstName')}
                  />
                  {errors.firstName && (
                    <p className='text-red-500 text-sm'>
                      {errors.firstName.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-1'>
                    Last Name <span className='text-red-500'>*</span>
                  </label>
                  <Input
                    placeholder='Enter last name'
                    {...register('lastName')}
                  />
                  {errors.lastName && (
                    <p className='text-red-500 text-sm'>
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Company Name (optional)
                </label>
                <Input placeholder='Company name' {...register('company')} />
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Country/Region <span className='text-red-500'>*</span>
                </label>
                <select
                  {...register('country')}
                  className='w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white'
                  defaultValue=''
                >
                  <option value='' disabled>
                    Select Country
                  </option>
                  <option value='Pakistan'>Pakistan</option>
                  <option value='United States'>United States</option>
                  <option value='Canada'>Canada</option>
                  <option value='United Kingdom'>United Kingdom</option>
                  <option value='Australia'>Australia</option>
                </select>
                {errors.country && (
                  <p className='text-red-500 text-sm mt-1'>
                    {errors.country.message}
                  </p>
                )}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Street Address
                </label>
                <Input
                  placeholder='House number and street name'
                  {...register('street')}
                />
                {errors.street && (
                  <p className='text-red-500 text-sm'>
                    {errors.street.message}
                  </p>
                )}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Town / City <span className='text-red-500'>*</span>
                </label>
                <Input placeholder='City' {...register('city')} />
                {errors.city && (
                  <p className='text-red-500 text-sm'>{errors.city.message}</p>
                )}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  State / Province <span className='text-red-500'>*</span>
                </label>
                <Input placeholder='State' {...register('state')} />
                {errors.state && (
                  <p className='text-red-500 text-sm'>{errors.state.message}</p>
                )}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  ZIP Code <span className='text-red-500'>*</span>
                </label>
                <Input placeholder='Postal code' {...register('zip')} />
                {errors.zip && (
                  <p className='text-red-500 text-sm'>{errors.zip.message}</p>
                )}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Phone Number <span className='text-red-500'>*</span>
                </label>
                <Input placeholder='Phone number' {...register('phone')} />
                {errors.phone && (
                  <p className='text-red-500 text-sm'>{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Email Address <span className='text-red-500'>*</span>
                </label>
                <Input placeholder='Email address' {...register('email')} />
                {errors.email && (
                  <p className='text-red-500 text-sm'>{errors.email.message}</p>
                )}
              </div>

              <div className='flex items-center gap-2'>
                <input type='checkbox' />
                <span className='text-black'>Create an account?</span>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  Additional Information
                </label>
                <p className='font-semibold text-black'>Order Notes</p>
                <textarea
                  placeholder='Notes about your order...'
                  {...register('additionalInfo')}
                  className='w-full border border-gray-300 rounded-lg px-3 py-2'
                />
              </div>
            </form>
          </div>

          <div className='flex flex-col justify-between items-center mt-5'>
            <div className='bg-gray-200 p-3 w-full rounded'>
              <p>
                Have a coupon?{' '}
                <span
                  onClick={() => setShowCoupon(true)}
                  className='text-red-600 cursor-pointer'
                >
                  Click here to enter coupon code
                </span>
              </p>

              <CouponCode
                showPopup={showCoupon}
                onClose={() => setShowCoupon(false)}
                onApply={handleCouponApply}
              />
            </div>

            <div className='w-full'>
              <h2 className='text-2xl font-semibold mb-5 text-gray-800'>
                Your Order
              </h2>

              <div className='bg-[#EDEFF5] shadow-md rounded-2xl p-6'>
                <div className='border-b border-gray-200 pb-3 mb-3'>
                  <div className='flex justify-between text-sm font-medium text-gray-700'>
                    <p>Product</p>
                    <p>Sub Total</p>
                  </div>
                </div>

                {items.map((item: Product) => (
                  <div
                    key={item.id}
                    className='flex justify-between items-center border-b border-gray-200 pb-2 gap-4'
                  >
                    <div className='flex items-center gap-3'>
                      <div className='relative w-[50px] h-[50px] bg-white rounded'>
                        <Image
                          src={item.images[0]}
                          alt={item.title}
                          fill
                          className='object-contain rounded'
                        />
                      </div>
                      <p className='text-sm font-medium text-gray-700'>
                        {item.title} × {item.quantity}
                      </p>
                    </div>

                    <p className='text-sm font-semibold'>
                      ${(item.newPrice * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}

                <div className='flex justify-between pt-3'>
                  <p>Subtotal:</p>
                  <p>${subtotal.toFixed(2)}</p>
                </div>

                {discount > 0 && (
                  <div className='flex justify-between text-green-600 pt-2'>
                    <p>Discount ({discount * 100}%)</p>
                    <p>- ${discountAmount.toFixed(2)}</p>
                  </div>
                )}

                <div className='flex justify-between pt-3'>
                  <p>Shipping:</p>
                  <p>${shipping.toFixed(2)}</p>
                </div>

                <div className='flex justify-between'>
                  <p>Tax:</p>
                  <p>${tax.toFixed(2)}</p>
                </div>

                <div className='flex justify-between font-bold text-lg pt-4 border-t mt-3'>
                  <p>Total</p>
                  <p>${orderTotal.toFixed(2)}</p>
                </div>

                <Button
                  onClick={handleSubmit(onSubmit)}
                  className='w-full mt-6 bg-aqua hover:bg-aqua text-white text-lg py-6 rounded-xl'
                >
                  Place Order
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Fragment>
  );
};

export default CheckoutPage;

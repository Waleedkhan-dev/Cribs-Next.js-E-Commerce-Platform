'use client';
import { Fragment } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Sidebar from '@/components/contact/sidebar';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import Container from '@/components/Container';

// Validation Schema
const contactSchema = z.object({
  firstName: z.string().min(1, { message: 'First name is required' }),
  lastName: z.string().min(1, { message: 'Last name is required' }),
  email: z
    .string()
    .min(1, { message: 'Email is required' })
    .email({ message: 'Invalid email address' }),
  phone: z.string().optional(),
  country: z.string().min(1, { message: 'Country is required' }),
  subject: z.string().min(1, { message: 'Subject is required' }),
  message: z.string().min(1, { message: 'Message is required' }),
});

type ContactFormData = z.infer<typeof contactSchema>;

const ContactPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const submit = (data: ContactFormData) => {
    console.log('Form submitted:', data);
  };

  return (
    <Fragment>
      <Container>
        <div className='w-full py-8 md:py-12 '>
          <div className='grid grid-cols-1 lg:grid-cols-[60%_40%] gap-8'>
            <div className='bg-white rounded-xl  p-6 sm:p-8 order-2 lg:order-1'>
              <h2 className='text-xl sm:text-2xl font-semibold text-gray-800 mb-4'>
                Ready to Work With Us
              </h2>
              <p className='text-gray-600 mb-6'>
                Contact us for all your questions and opinions.
              </p>

              <form
                onSubmit={handleSubmit(submit)}
                className='flex flex-col space-y-3'
              >
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                  <div>
                    <label className='text-sm font-medium text-gray-700'>
                      First Name <span className='text-red-500'>*</span>
                    </label>
                    <Input
                      type='text'
                      {...register('firstName')}
                      placeholder='First Name'
                      className='mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-red-500 focus:border-red-500'
                    />
                    {errors.firstName && (
                      <p className='text-red-500 text-xs mt-1'>
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className='text-sm font-medium text-gray-700'>
                      Last Name <span className='text-red-500'>*</span>
                    </label>
                    <Input
                      type='text'
                      {...register('lastName')}
                      placeholder='Last Name'
                      className='mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-red-500 focus:border-red-500'
                    />
                    {errors.lastName && (
                      <p className='text-red-500 text-xs mt-1'>
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className='text-sm font-medium text-gray-700'>
                    Email <span className='text-red-500'>*</span>
                  </label>
                  <Input
                    type='email'
                    {...register('email')}
                    placeholder='Email Address'
                    className='mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-red-500 focus:border-red-500'
                  />
                  {errors.email && (
                    <p className='text-red-500 text-xs mt-1'>
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className='text-sm font-medium text-gray-700'>
                    Phone Number{' '}
                    <span className='text-gray-400'>(Optional)</span>
                  </label>
                  <Input
                    type='tel'
                    {...register('phone')}
                    placeholder='Phone Number'
                    className='mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-red-500 focus:border-red-500'
                  />
                </div>

                <div>
                  <label className='text-sm font-medium text-gray-700'>
                    Country / Region <span className='text-red-500'>*</span>
                  </label>
                  <select
                    {...register('country')}
                    className='mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-900 focus:ring-1 focus:ring-red-500 focus:border-red-500'
                  >
                    <option value=''>Select Country</option>
                    <option value='US'>United States</option>
                    <option value='UK'>United Kingdom</option>
                    <option value='PK'>Pakistan</option>
                    <option value='IN'>India</option>
                    <option value='CA'>Canada</option>
                  </select>
                  {errors.country && (
                    <p className='text-red-500 text-xs mt-1'>
                      {errors.country.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className='text-sm font-medium text-gray-700'>
                    Subject <span className='text-red-500'>*</span>
                  </label>
                  <Input
                    type='text'
                    {...register('subject')}
                    placeholder='Subject'
                    className='mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-red-500 focus:border-red-500'
                  />
                  {errors.subject && (
                    <p className='text-red-500 text-xs mt-1'>
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className='text-sm font-medium text-gray-700'>
                    Message <span className='text-red-500'>*</span>
                  </label>
                  <textarea
                    rows={4}
                    {...register('message')}
                    placeholder='Write your message...'
                    className='mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-red-500 focus:border-red-500'
                  />
                  {errors.message && (
                    <p className='text-red-500 text-xs mt-1'>
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div className='flex items-start gap-2'>
                  <input type='checkbox' id='news' className='mt-1' />
                  <label htmlFor='news' className='text-sm text-gray-600'>
                    I want to receive news and updates once in a while. By
                    submitting, I agree to the{' '}
                    <Link href='/page/policy' className='underline text-aqua'>
                      Terms & Conditions
                    </Link>
                  </label>
                </div>

                <button
                  type='submit'
                  className='bg-aqua w-fit px-6 py-2  text-white font-medium rounded-lg shadow-md transition-all duration-200'
                >
                  Send Message
                </button>
              </form>
            </div>

            <div className='bg-white rounded-xl  p-6 order-1 lg:order-2'>
              <Sidebar />
            </div>
          </div>
          <div className='h-[40vh] w-full py-6 mt-6'>
            <h1 className='uppercase text-lg font-semibold mb-3 text-gray-800'>
              Find us on Google Map
            </h1>
            <div className='w-full h-full rounded overflow-hidden shadow-md'>
              <iframe
                title='Google Map - Bahawalpur, Pakistan'
                src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d111256.75813912721!2d71.60743845298978!3d29.376914864543426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b90c46c611ad5%3A0xfcdf0da8e103f862!2sBahawalpur%2C%20Pakistan!5e0!3m2!1sen!2s!4v1761203835659!5m2!1sen!2s'
                width='100%'
                height='100%'
                style={{ border: 0 }}
                loading='lazy'
                allowFullScreen
                referrerPolicy='no-referrer-when-downgrade'
              ></iframe>
            </div>
          </div>
        </div>
      </Container>
    </Fragment>
  );
};

export default ContactPage;

'use client';

import { Fragment } from 'react';

import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { forgetPasswordData } from '@/constant/forgetpassword';
import lock from '../../../../public/newarrival/lock.png';
import { Button } from '@/components/ui/button';

interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
  accepted: boolean;
}

const ResetFormValidation = z.object({
  email: z
    .string()
    .email({ message: 'Invalid email' })
    .nonempty('Email is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Confirm Password is required'),
  accepted: z.boolean(),
});

const ForgetPassword = () => {
  const {
    title,
    emailLabel,
    newPasswordLabel,
    confirmPasswordLabel,
    checkboxLabel,
    buttonText,
  } = forgetPasswordData;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(ResetFormValidation),
  });

  const onSubmitForm = (data: FormData) => {
    if (data.password !== data.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    console.log('Form submitted:', data);
    alert('Password reset request sent!');
  };

  return (
    <Fragment>
      <div className='grid grid-cols-1 md:grid-cols-2 w-full min-h-screen'>
        <div className='relative flex items-center  bg-white justify-center  md:h-auto h-[300px]'>
          <Image
            src={lock}
            alt='Sign Up'
            width={400}
            height={400}
            className='object-cover md:object-contain rounded-bl-[150px] md:rounded-bl-[0px]'
          />
        </div>

        <section className='flex items-center justify-center  dark:bg-gray-900 md:h-auto'>
          <div className='w-full p-6 bg-white rounded-lg shadow dark:border sm:max-w-md dark:bg-gray-800 dark:border-gray-700 sm:p-8'>
            <h2 className='mb-1 text-xl font-bold text-aqua md:text-2xl dark:text-white text-center'>
              {title}
            </h2>

            <form
              onSubmit={handleSubmit(onSubmitForm)}
              className='mt-4 space-y-4 lg:mt-5 md:space-y-5'
            >
              <div>
                <label
                  htmlFor='email'
                  className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
                >
                  {emailLabel}
                </label>
                <Input
                  {...register('email')}
                  type='email'
                  id='email'
                  placeholder='name@company.com'
                  className='bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 block w-full p-2.5'
                />
                {errors.email && (
                  <p className='text-red-500'>{errors.email.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor='password'
                  className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
                >
                  {newPasswordLabel}
                </label>
                <Input
                  {...register('password')}
                  type='password'
                  id='password'
                  placeholder='••••••••'
                  className='bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 block w-full p-2.5'
                />
                {errors.password && (
                  <p className='text-red-500'>{errors.password.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor='confirmPassword'
                  className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
                >
                  {confirmPasswordLabel}
                </label>
                <input
                  {...register('confirmPassword')}
                  type='password'
                  id='confirmPassword'
                  placeholder='••••••••'
                  className='bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 block w-full p-2.5'
                />
                {errors.confirmPassword && (
                  <p className='text-red-500'>
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <div className='flex items-start'>
                <div className='flex items-center h-5'>
                  <Input
                    {...register('accepted')}
                    type='checkbox'
                    id='terms'
                    className='w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300'
                  />
                </div>
                <div className='ml-3 text-sm'>
                  <label
                    htmlFor='terms'
                    className='font-light text-gray-500 dark:text-gray-300'
                  >
                    {checkboxLabel.split('Terms')[0]}
                    <a
                      href='#'
                      className='font-medium text-primary-600 hover:underline'
                    >
                      Terms and Conditions
                    </a>
                  </label>
                </div>
              </div>

              <Button
                type='submit'
                className='w-full text-white bg-aqua hover:bg-primary-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center'
              >
                {buttonText}
              </Button>
            </form>
          </div>
        </section>
      </div>
    </Fragment>
  );
};

export default ForgetPassword;

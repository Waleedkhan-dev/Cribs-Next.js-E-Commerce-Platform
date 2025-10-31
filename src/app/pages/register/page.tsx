'use client';

import { Fragment, useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { IoEyeOutline } from 'react-icons/io5';
import { FaRegEyeSlash } from 'react-icons/fa';
import registerImage from '../../../../public/newarrival/lock.png';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import axios from 'axios';
import { emitAuthEvent } from '@/utils/authEvent';

const RegisterSchema = z
  .object({
    fullName: z
      .string()
      .nonempty('Your name is required')
      .min(3, 'Full name must be at least 3 characters')
      .max(12, 'Full name not more then 12 characters')
      .regex(/^[A-Za-z\s]+$/, {
        message: 'Name should only contain letters and spaces',
      }),

    email: z
      .string()
      .nonempty('Email is required')
      .email('Invalid email address')
      .max(20, 'Email not be  more then 20 characters'),
    password: z
      .string()
      .nonempty('Password is required')
      .min(6, 'Password must be at least 6 characters')
      .max(20, 'Password must be at most 20 characters'),
    confirmPassword: z.string().nonempty('Confirm password is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type RegisterFormData = z.infer<typeof RegisterSchema>;

const Register = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegisterSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data: RegisterFormData) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/signup', data);
      if (res.status === 201) {
        toast.success('Registration successful!');
        reset();
        emitAuthEvent();
        router.push('/');
      }
    } catch (err) {
      toast.error('Something went wrong!');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Fragment>
      <div className='min-h-screen grid grid-cols-1 md:grid-cols-2'>
        <div className='bg-white flex items-center justify-center'>
          <Image
            src={registerImage}
            alt='Signup Illustration'
            width={400}
            height={400}
            className='object-cover'
          />
        </div>

        <div className='flex items-center justify-center p-6'>
          <div className='w-full max-w-md space-y-6'>
            <h1 className='text-3xl font-bold text-[#00B9AE]'>Register</h1>
            <p className='text-[#6C7275] text-base'>Join Us</p>

            <form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
              <div>
                <label className='text-black text-base'>Your Name</label>
                <Input
                  {...register('fullName')}
                  placeholder='Enter your full name'
                  className='rounded-lg border-gray-300 focus:ring-[#00B9AE] focus:border-[#00B9AE]'
                />
                {errors.fullName && (
                  <p className='text-red-500 text-sm'>
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <label className='text-black text-base'>Email Address</label>
                <Input
                  {...register('email')}
                  type='email'
                  placeholder='Enter your email'
                  className='rounded-lg border-gray-300 focus:ring-[#00B9AE] focus:border-[#00B9AE]'
                />
                {errors.email && (
                  <p className='text-red-500 text-sm'>{errors.email.message}</p>
                )}
              </div>

              <div className='relative'>
                <label className='text-black text-base'>Password</label>
                <Input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Enter your password'
                  className='rounded-lg border-gray-300 focus:ring-[#00B9AE] focus:border-[#00B9AE] pr-10'
                />
                <div
                  className='absolute right-3 top-9 cursor-pointer text-gray-600'
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
                </div>
                {errors.password && (
                  <p className='text-red-500 text-sm'>
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className='relative'>
                <label className='text-black text-base'>Confirm Password</label>
                <Input
                  {...register('confirmPassword')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Confirm your password'
                  className='rounded-lg border-gray-300 focus:ring-[#00B9AE] focus:border-[#00B9AE] pr-10'
                />
                <div
                  className='absolute right-3 top-9 cursor-pointer text-gray-600'
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
                </div>
                {errors.confirmPassword && (
                  <p className='text-red-500 text-sm'>
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <Button
                type='submit'
                className='bg-[#00B9AE] cursor-pointer hover:bg-[#009e96] rounded px-6 py-3 text-white font-semibold transition'
              >
                {loading ? (
                  <>
                    <span className='h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin'></span>
                    Loading...
                  </>
                ) : (
                  'Register'
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Register;

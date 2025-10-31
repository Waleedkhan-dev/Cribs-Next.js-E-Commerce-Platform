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
import Link from 'next/link';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setUser } from '@/redux/features/userSlice';
import { emitAuthEvent } from '@/utils/authEvent';

const RegisterSchema = z.object({
  email: z
    .string()
    .nonempty('email is required')
    .email('Invalid email address')
    .max(40, 'Email not be more then 40 characters'),
  password: z
    .string()
    .nonempty('password is required')
    .min(6, 'Password must be at least 6 characters'),
});

type RegisterFormData = z.infer<typeof RegisterSchema>;

const Login = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegisterSchema),
  });
  const dispatch = useDispatch();
  const onSubmit = async (data: RegisterFormData) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/login', data, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true,
      });

      if (res.status === 200) {
        toast.success('Login successful!');
        reset();
        emitAuthEvent();
        const user = res.data.user;
        if (user) {
          dispatch(
            setUser({
              _id: user._id,
              username: user.fullName,
              email: user.email,
              phone: user.phone || '',
            })
          );
        }

        router.push('/');
      }
    } catch (err: null | any) {
      if (err.response && err.response.status === 401) {
        toast.error('Invalid email or password!');
      } else {
        toast.error('Something went wrong!');
      }
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Fragment>
      <div className='min-h-screen grid grid-cols-1 md:grid-cols-2'>
        <div className=' relative h-full w-full flex items-center justify-center'>
          <Image
            src={registerImage}
            alt='Signup Illustration'
            width={400}
            height={400}
            className='object-cover '
          />
        </div>

        <div className='flex items-center justify-center p-6'>
          <div className='w-full max-w-md space-y-6'>
            <h1 className='text-3xl font-bold text-start text-[#00B9AE]'>
              Wellcome Back
            </h1>
            <p className='text-[#6C7275] text-base'>LOGIN TO CONTINUE</p>

            <form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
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
                <Link
                  href='/pages/forgetpassword'
                  className='border-b-[1px] border-gray-300 text-gray-500 curser-pointer'
                >
                  Forget Password
                </Link>
              </div>

              <Button
                type='submit'
                className=' bg-[#00B9AE] cursor-pointer hover:bg-[#009e96] rounded px-6 py-3 text-white font-semibold transition'
              >
                {loading ? (
                  <>
                    <span className='h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin'></span>
                    Loading...
                  </>
                ) : (
                  'Login'
                )}
              </Button>
              <h1>
                NEW USER ?{' '}
                <Link
                  href='/pages/register'
                  className=' font-inter font-normal text-[15px] leading-[36px] text-aqua text-center'
                >
                  SIGN UP
                </Link>
              </h1>
            </form>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Login;

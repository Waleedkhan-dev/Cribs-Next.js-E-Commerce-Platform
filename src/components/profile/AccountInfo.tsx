'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import axios from 'axios';
import { toast } from 'react-toastify';
import { updateProfile } from '@/redux/features/userSlice';

const AccountValidation = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
});

const AccountInfo = () => {
  const {
    username,
    email,
    _id: userId,
  } = useSelector((state: RootState) => state.user);
  console.log('userid id', userId);

  const user = useSelector((state: RootState) => state.user);
  console.log('user datat', user);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(AccountValidation),
    defaultValues: {
      firstName: username,
      email: email,
    },
  });

  const dispatch = useDispatch();

  const onSubmit = async (data: any) => {
    const payload = {
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
    };

    try {
      const res = await axios.put(`/api/user/${userId}`, payload, {
        withCredentials: true,
      });

      dispatch(updateProfile(payload));

      toast.success('Profile updated successfully ✅');
    } catch (error) {
      toast.error('Something went wrong ❌');
    }
  };

  return (
    <div className='bg-white rounded-2xl w-full max-w-3xl mx-auto p-6'>
      <h1 className='text-xl sm:text-2xl font-semibold mb-6 text-gray-800'>
        Account Info
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex flex-col gap-6 text-gray-700'
      >
        <div className='grid grid-cols-1 sm:grid-cols-1 gap-4 sm:gap-6'>
          <div className='flex flex-col gap-2'>
            <label className='text-sm sm:text-base font-medium'>
              Full Nmae <span className='text-red-500'>*</span>
            </label>
            <input
              type='text'
              {...register('fullName')}
              defaultValue={username}
              placeholder='Enter full name'
              className='bg-gray-100 px-4 py-2.5 rounded-lg outline-none focus:ring-2 focus:ring-aqua'
            />

            {errors.fullName && (
              <p className='text-red-500 text-xs sm:text-sm'>
                {errors.fullName.message}
              </p>
            )}
          </div>
        </div>

        <div className='flex flex-col gap-2'>
          <label className='text-sm sm:text-base font-medium'>
            Email Address <span className='text-red-500'>*</span>
          </label>
          <input
            type='email'
            defaultValue={email}
            {...register('email')}
            placeholder='Enter email address'
            className='bg-gray-100 px-4 py-2.5 rounded-lg outline-none focus:ring-2 focus:ring-aqua'
          />
          {errors.email && (
            <p className='text-red-500 text-xs sm:text-sm'>
              {errors.email.message}
            </p>
          )}
        </div>

        <div className='flex flex-col gap-2'>
          <label className='text-sm sm:text-base font-medium'>
            Phone Number (optional)
          </label>
          <input
            type='tel'
            {...register('phone')}
            placeholder='Enter phone number'
            className='bg-gray-100 px-4 py-2.5 rounded-lg outline-none focus:ring-2 focus:ring-aqua'
          />
        </div>

        <button
          type='submit'
          className='px-8 py-2.5 rounded-lg c bg-aqua text-white font-medium shadow-sm hover:bg-aqua/90 transition'
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default AccountInfo;

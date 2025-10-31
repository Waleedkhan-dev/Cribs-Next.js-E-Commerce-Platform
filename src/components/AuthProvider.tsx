'use client';

import { useEffect } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/redux/store';
import { setUser, clearUser } from '@/redux/features/userSlice';

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const res = await axios.get('/api/me', { withCredentials: true });
        const user = res.data.user;

        if (user) {
          dispatch(
            setUser({
              username: user.fullName,
              email: user.email,
              _id: user._id,
            })
          );
        } else {
          dispatch(clearUser());
        }
      } catch {
        dispatch(clearUser());
      }
    };

    getCurrentUser();

    window.addEventListener('auth-update', getCurrentUser);

    return () => {
      window.removeEventListener('auth-update', getCurrentUser);
    };
  }, [dispatch]);

  return <>{children}</>;
};

export default AuthProvider;

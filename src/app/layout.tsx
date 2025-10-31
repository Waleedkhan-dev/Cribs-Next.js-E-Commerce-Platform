'use client';

import './globals.css';
import NavBarSection from '@/components/navbar/home';
import FooterPage from '@/components/Footer/FooterPage';
import { Provider } from 'react-redux';
import { store, persistor } from '@/redux/store';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AuthProvider from '@/components/AuthProvider';
import { PersistGate } from 'redux-persist/integration/react';
import { Geist, Geist_Mono } from 'next/font/google';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <NavBarSection />
            <AuthProvider>{children}</AuthProvider>
            <FooterPage />
            <ToastContainer
              position='top-center'
              autoClose={2000}
              className='z-[99999]'
            />
          </PersistGate>
        </Provider>
      </body>
    </html>
  );
}

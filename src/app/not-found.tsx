import Link from 'next/link';
import { Fragment } from 'react';

export default function NotFound() {
  return (
    <Fragment>
      <div className='flex flex-col gap-8 items-center justify-center h-[70vh]'>
        <h2 className='text-textcolor text-8xl font-semibold'>404 Not Found</h2>
        <p className='text-textcolor text-xl'>
          Your visited page not found. You may go home page.
        </p>
        <button className='bg-aqua text-white px-6 py-2 rounded-md'>
          <Link href='/'>Back to Home page</Link>
        </button>
      </div>
    </Fragment>
  );
}

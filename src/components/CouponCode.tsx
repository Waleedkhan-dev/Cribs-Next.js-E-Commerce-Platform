'use client';
import { useState } from 'react';
import { toast } from 'react-toastify';

interface CouponCodeProps {
  showPopup: boolean;
  onClose: () => void;
  onApply: (discount: number) => void;
}

const CouponCode: React.FC<CouponCodeProps> = ({
  showPopup,
  onClose,
  onApply,
}) => {
  const [coupon, setCoupon] = useState<string>('');

  const handleApply = () => {
    if (coupon === 'waleed@173') {
      toast.success('🎉 You successfully got 20% OFF!', {
        position: 'top-center',
        autoClose: 2000,
      });
      onApply(0.2);
      setTimeout(() => onClose(), 1000);
    } else {
      toast.error('❌ Invalid coupon. Please enter the correct code.', {
        position: 'top-center',
        autoClose: 2000,
      });
      onApply(0); // no discount
    }
    setCoupon('');
  };

  if (!showPopup) return null;

  return (
    <div className='fixed inset-0 bg-black/20 flex justify-center items-center z-50'>
      <div className='bg-white rounded-2xl shadow-lg p-8 w-[90%] max-w-md relative'>
        <button
          onClick={onClose}
          className='absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold'
        >
          ✕
        </button>

        <h2 className='text-xl font-semibold mb-4 text-gray-800'>
          Apply your coupon code
        </h2>

        <input
          type='text'
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          placeholder='Enter your coupon code'
          className='w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:border-aqua'
        />

        <button
          onClick={handleApply}
          className='w-full bg-aqua text-white font-semibold py-2 rounded-lg hover:bg-aqua/80 transition-all'
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default CouponCode;

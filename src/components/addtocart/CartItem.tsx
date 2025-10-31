// 'use client';
// import Image from 'next/image';
// import { Button } from '../ui/button';
// import { Product } from '@/types/product';
// import { useDispatch } from 'react-redux';
// import { increaseQuantity } from '@/redux/features/cartSlice';

// interface CartItemCardProps {
//   item: Product;
// }

// const CartItemCard = ({ item }: CartItemCardProps) => {
//   const dispatch = useDispatch();

//   const addQuantity = () => dispatch(increaseQuantity(item.id));
//   const decreaseQuantity = () => dispatch(decreaseQuantity(item.id));

//   return (
//     <div className='flex flex-col md:flex-row items-start md:items-center gap-6 border rounded-xl p-4 hover:shadow-sm transition-all'>
//       <div className='relative w-[120px] h-[120px] flex-shrink-0'>
//         <Image
//           src={item.images[0]}
//           alt={item.title}
//           fill
//           className='object-contain rounded-lg'
//         />
//       </div>

//       <div className='flex-1'>
//         <h2 className='text-base md:text-lg font-semibold'>{item.title}</h2>
//         <p className='text-red-600 font-bold text-lg'>${item.newPrice}</p>

//         <div className='flex items-center gap-2 mt-3'>
//           <Button onClick={decreaseQuantity} variant='outline' size='sm'>
//             -
//           </Button>
//           <span className='font-medium text-base'>{item.quantity}</span>
//           <Button onClick={addQuantity} variant='outline' size='sm'>
//             +
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CartItemCard;

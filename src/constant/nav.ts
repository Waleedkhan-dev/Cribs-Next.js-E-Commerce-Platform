import { StaticImageData } from 'next/image';
import topNavimage from './../../public/images/topnav.png';

interface navbarDataType {
  tilte: string;
  subtilte: string;
  offer?: string;
  permotionCode?: string;
  code?: string;
  image?: StaticImageData;
  btn?: string;
}

export const navbarData: navbarDataType = {
  tilte: 'convertibale cribs',
  subtilte: 'Ott 3-IN-1 fULL-sIZE',
  offer: '10%',
  permotionCode: 'Enter Promo Code',
  code: 'SWAT100F',
  image: topNavimage,
  btn: 'SHOP NOW',
};

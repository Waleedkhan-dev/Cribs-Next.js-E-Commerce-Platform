import { StaticImageData } from 'next/image';
import HeroImage from '../../public/images/hero.png';

interface HeroDataType {
  title: string;
  subtitle?: string;
  btn: string;
  image: StaticImageData;
  paragraph: string;
}
export const HeroData: HeroDataType[] = [
  {
    title: 'Bobolax',

    paragraph: `Lorem ipsum dolor  sit amet, c agwegsrhdfhg`,
    btn: 'SHOP NOW',
    image: HeroImage,
  },
  {
    title: 'Bobolax',

    paragraph: 'Lorem ipsum dolor sit amet, c',
    btn: 'SHOP NOW',
    image: HeroImage,
  },
  {
    title: 'Bobolax',

    paragraph: 'Lorem ipsum dolor sit amet, c',
    btn: 'SHOP NOW',
    image: HeroImage,
  },
];

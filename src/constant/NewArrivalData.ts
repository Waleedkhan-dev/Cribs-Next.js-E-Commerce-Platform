import { StaticImageData } from 'next/image';
import recommendedImage1 from '../../public/newarrival/ar1.png';
import recommendedImage2 from '../../public/newarrival/ar2.png';
import recommendedImage3 from '../../public/newarrival/ar3.png';
import recommendedImage4 from '../../public/newarrival/ar4.png';
import recommendedImage5 from '../../public/newarrival/ar5.png';
import recommendedImage6 from '../../public/newarrival/ar5.png';
export interface PromotionType {
  offers: string[];
  expiry: string;
}
export interface NewArrivalDataType {
  id: number;
  category: string;
  title: string;
  rating: number;
  images: StaticImageData[];
  newPrice: number;
  totalPerItem: number;
  status?: 'new' | 'Price order' | 'gift';
  promotion?: PromotionType;
}

export const NewArrivalData: NewArrivalDataType[] = [
  {
    id: 1,
    category: 'Best Sellers',
    title: 'Choco Baby Bouncer Balloon up to 18kg',
    rating: 4,
    images: [recommendedImage1, recommendedImage2],
    newPrice: 2000,
    totalPerItem: 1.2,
    status: 'new',
    promotion: {
      offers: [
        '• Buy 02 boxes get a Snack Tray',
        '• Buy 04 boxes get a free Block Toys',
      ],
      expiry: '9:00pm, 25/5/2024',
    },
  },
  {
    id: 3,
    category: 'Best Sellers',
    title: 'Soft Cotton Baby Blanket - Premium',
    rating: 4,
    images: [recommendedImage3],
    newPrice: 1800,
    totalPerItem: 2.3,
    promotion: {
      offers: [
        '• Buy 02 boxes get a Snack Tray',
        '• Buy 04 boxes get a free Block Toys',
      ],
      expiry: '9:00pm, 25/5/2024',
    },
  },
  {
    id: 4,
    category: 'Best Sellers',
    title: 'Baby Comfort Diaper Pack of 4',
    rating: 5,
    images: [recommendedImage4, recommendedImage5],
    newPrice: 2600,
    totalPerItem: 3.2,
    status: 'new',
    promotion: {
      offers: [
        '• Buy 02 boxes get a Snack Tray',
        '• Buy 04 boxes get a free Block Toys',
      ],
      expiry: '9:00pm, 25/5/2024',
    },
  },
  {
    id: 5,
    category: 'Best Sellers',
    title: 'Multi-functional Baby Play Mat',
    rating: 5,
    images: [recommendedImage5, recommendedImage6],
    newPrice: 3200,
    totalPerItem: 4.0,
    promotion: {
      offers: [
        '• Buy 02 boxes get a Snack Tray',
        '• Buy 04 boxes get a free Block Toys',
      ],
      expiry: '9:00pm, 25/5/2024',
    },
  },
  {
    id: 7,
    category: 'Top Rated',
    title: 'Organic Baby Lotion – Sensitive Skin',
    rating: 5,
    images: [recommendedImage1, recommendedImage2],
    newPrice: 1800,
    totalPerItem: 1.5,
    status: 'new',
    promotion: {
      offers: [
        '• Buy 02 boxes get a Snack Tray',
        '• Buy 04 boxes get a free Block Toys',
      ],
      expiry: '9:00pm, 25/5/2024',
    },
  },
  {
    id: 9,
    category: 'Top Rated',
    title: 'Baby Carrier with Back Support',
    rating: 5,
    images: [recommendedImage5, recommendedImage6],
    newPrice: 4000,
    totalPerItem: 1.8,
  },
  {
    id: 10,
    category: 'Top Rated',
    title: 'Adjustable Feeding Bottle 2-in-1',
    rating: 4,
    images: [recommendedImage2],
    newPrice: 1200,
    totalPerItem: 3.4,
    status: 'new',
  },
  {
    id: 13,
    category: 'Pregnancy & Postpartum',
    title: 'Organic Nipple Balm 100% Safe',
    rating: 4,
    images: [recommendedImage2],
    newPrice: 1300,
    totalPerItem: 1.7,
  },
  {
    id: 14,
    category: 'Pregnancy & Postpartum',
    title: 'Maternity Pillow Ergonomic Support',
    rating: 5,
    images: [recommendedImage5],
    newPrice: 4200,
    totalPerItem: 2.1,
    status: 'new',
  },
  {
    id: 15,
    category: 'Pregnancy & Postpartum',
    title: 'Vitamin Supplement for Moms',
    rating: 3,
    images: [recommendedImage3],
    newPrice: 900,
    totalPerItem: 1.2,
  },
  {
    id: 17,
    category: 'Milks & Foods',
    title: 'Organic Baby Cereal – Rice Flavor',
    rating: 4,
    images: [recommendedImage1],
    newPrice: 1300,
    totalPerItem: 2.8,
  },
  {
    id: 18,
    category: 'Milks & Foods',
    title: 'Fruit Puree Pack of 3',
    rating: 5,
    images: [recommendedImage2, recommendedImage4],
    newPrice: 1100,
    totalPerItem: 1.9,
    status: 'new',
  },
  {
    id: 19,
    category: 'Milks & Foods',
    title: 'Baby Feeding Set with Spoon',
    rating: 4,
    images: [recommendedImage3],
    newPrice: 900,
    totalPerItem: 3.3,
  },
  {
    id: 25,
    category: 'Diapers & Wipes',
    title: 'Disposable Diaper Bags Pack',
    rating: 5,
    images: [recommendedImage6],
    newPrice: 1000,
    totalPerItem: 2.7,
  },
  {
    id: 26,
    category: 'Infant',
    title: 'Infant Stroller Comfort Seat',
    rating: 5,
    images: [recommendedImage2, recommendedImage3],
    newPrice: 5000,
    totalPerItem: 1.8,
    status: 'new',
  },
  {
    id: 27,
    category: 'Infant',
    title: 'Infant Bed Soft Cotton Cushion',
    rating: 4,
    images: [recommendedImage1],
    newPrice: 2300,
    totalPerItem: 2.9,
  },
  {
    id: 29,
    category: 'Infant',
    title: 'Infant Bibs Cotton 3-Pack',
    rating: 4,
    images: [recommendedImage4],
    newPrice: 700,
    totalPerItem: 3.0,
  },
  {
    id: 30,
    category: 'Infant',
    title: 'Soft Grip Baby Nail Cutter',
    rating: 5,
    images: [recommendedImage5],
    newPrice: 500,
    totalPerItem: 1.4,
  },
];

import { StaticImageData } from 'next/image';
import recommendedImage1 from '../../public/images/re1.png';
import recommendedImage2 from '../../public/images/re2.png';
import recommendedImage3 from '../../public/images/re3.png';
import recommendedImage4 from '../../public/images/re4.png';
import recommendedImage5 from '../../public/images/re5.png';
import recommendedImage6 from '../../public/images/re1.png';

interface PromotionType {
  title?: string;
  description?: string;
  offers?: string[];
  expiry?: string;
}

export interface RecommendedDataType {
  id: number;
  category: string;
  title: string;
  description?: string; // ✅ optional description
  rating: number;
  images: StaticImageData[];
  newPrice: number;
  oldPrice: number;
  off: number;
  totalPerItem: number;
  status?: 'new' | 'out-of-stock' | 'sale'; // ✅ added 'sale' status
  star?: string;
  shipping?: 'free' | number; // ✅ free or shipping cost
  freeGift?: boolean; // ✅ free gift available or not
  inStock?: boolean; // ✅ stock status
  tags?: string[]; // ✅ product tags
  features?: string[]; // ✅ key features
  relatedProducts?: number[]; // ✅ IDs of related products
  promotion?: PromotionType;
}

export const RecommendedData: RecommendedDataType[] = [
  // 🧡 Best Sellers
  {
    id: 1,
    category: 'Best Sellers',
    title: 'Choco Baby Bouncer Balloon up to 18kg',
    description:
      'Comfortable and safe baby bouncer with balloon design, suitable for babies up to 18kg. Perfect for soothing and entertaining your little one.',
    rating: 4,
    images: [
      recommendedImage1,
      recommendedImage2,
      recommendedImage3,
      recommendedImage4,
    ],
    newPrice: 2000,
    oldPrice: 3000,
    off: 33,
    totalPerItem: 1.2,
    status: 'new',
    star: '⭐⭐⭐⭐',
    shipping: 'free',
    freeGift: true,
    inStock: true,
    tags: ['bouncer', 'baby-gear', 'new-arrival'],
    features: ['Adjustable height', 'Machine washable', 'Portable design'],
    relatedProducts: [2, 3, 26],
    promotion: {
      offers: [
        '• Buy 02 boxes get a Snack Tray',
        '• Buy 04 boxes get a free Block Toys',
      ],
      expiry: '9:00pm, 25/5/2024',
    },
  },
  {
    id: 2,
    category: 'Best Sellers',
    title: 'Baby Feeding Chair Foldable Comfort',
    description:
      'Foldable feeding chair with extra comfort padding. Easy to store and perfect for family meals.',
    rating: 5,
    images: [recommendedImage2, recommendedImage3, recommendedImage1],
    newPrice: 3500,
    oldPrice: 4500,
    off: 22,
    totalPerItem: 1.6,
    status: 'out-of-stock',
    shipping: 2.2,
    freeGift: false,
    inStock: false,
    tags: ['feeding', 'chair', 'foldable'],
    features: ['Foldable design', 'Easy to clean', 'Safety belt'],
    relatedProducts: [1, 19, 27],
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
    description:
      'Ultra-soft premium cotton blanket for your baby. Provides warmth and comfort during sleep.',
    rating: 4,
    images: [recommendedImage3, recommendedImage4, recommendedImage5],
    newPrice: 1800,
    oldPrice: 2300,
    off: 21,
    totalPerItem: 2.3,
    star: '⭐⭐⭐⭐',
    shipping: 'free',
    freeGift: true,
    inStock: true,
    tags: ['blanket', 'cotton', 'premium'],
    features: ['100% cotton', 'Machine washable', 'Hypoallergenic'],
    relatedProducts: [4, 5, 27],
    promotion: {
      offers: [
        '• Buy 02 boxes get a Snack Tray',
        '• Buy 04 boxes get a free Block Toys',
      ],
      expiry: '9:00pm, 25/5/2024',
    },
  },

  // ⭐ Top Rated
  {
    id: 6,
    category: 'Top Rated',
    title: 'Soft Baby Diapers Premium Pack',
    description:
      'Premium soft diapers with extra absorption. Keeps your baby dry and comfortable all day.',
    rating: 5,
    images: [recommendedImage3, recommendedImage2, recommendedImage1],
    newPrice: 2500,
    oldPrice: 3200,
    off: 20,
    totalPerItem: 2.1,
    shipping: 'free',
    freeGift: true,
    inStock: true,
    tags: ['diapers', 'premium', 'baby-care'],
    features: ['Extra absorption', 'Soft material', 'Wetness indicator'],
    relatedProducts: [21, 25, 4],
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
    description:
      'Organic lotion specially formulated for sensitive baby skin. Free from harsh chemicals.',
    rating: 5,
    images: [recommendedImage1, recommendedImage2, recommendedImage3],
    newPrice: 1800,
    oldPrice: 2200,
    off: 18,
    totalPerItem: 1.5,
    status: 'new',
    shipping: 2.2,
    freeGift: false,
    inStock: true,
    tags: ['lotion', 'organic', 'sensitive-skin'],
    features: ['100% organic', 'Dermatologist tested', 'No parabens'],
    relatedProducts: [11, 13, 15],
  },

  // 🤰 Pregnancy & Postpartum
  {
    id: 11,
    category: 'Pregnancy & Postpartum',
    title: 'Postpartum Care Lotion for Moms',
    description:
      'Specialized lotion for postpartum care. Helps in recovery and provides comfort.',
    rating: 4,
    images: [recommendedImage4, recommendedImage5, recommendedImage6],
    newPrice: 1800,
    oldPrice: 2300,
    off: 10,
    totalPerItem: 3.4,
    shipping: 'free',
    freeGift: true,
    inStock: true,
    tags: ['postpartum', 'mom-care', 'recovery'],
    features: ['Soothing formula', 'Quick absorption', 'Natural ingredients'],
    relatedProducts: [12, 13, 14],
  },
  {
    id: 12,
    category: 'Pregnancy & Postpartum',
    title: 'Maternity Support Belt Adjustable',
    description:
      'Adjustable maternity support belt for comfort during pregnancy. Reduces back pain and provides support.',
    rating: 5,
    images: [recommendedImage1, recommendedImage3, recommendedImage4],
    newPrice: 2600,
    oldPrice: 3200,
    off: 18,
    totalPerItem: 2.9,
    status: 'out-of-stock',
    star: '⭐⭐⭐⭐',
    shipping: 2.2,
    freeGift: false,
    inStock: false,
    promotion: {
      offers: [
        '• Buy 02 boxes get a Snack Tray',
        '• Buy 04 boxes get a free Block Toys',
      ],
      expiry: '9:00pm, 25/5/2024',
    },
    tags: ['maternity', 'support', 'pregnancy'],
    features: ['Adjustable fit', 'Breathable material', 'Easy to wear'],
    relatedProducts: [11, 13, 14],
  },

  // 🍼 Milks & Foods
  {
    id: 16,
    category: 'Milks & Foods',
    title: 'Infant Milk Formula Stage 2',
    description:
      'Nutritious infant milk formula for stage 2. Contains essential nutrients for baby growth.',
    rating: 4,
    images: [recommendedImage5, recommendedImage6, recommendedImage1],
    newPrice: 1500,
    promotion: {
      offers: [
        '• Buy 02 boxes get a Snack Tray',
        '• Buy 04 boxes get a free Block Toys',
      ],
      expiry: '9:00pm, 25/5/2024',
    },
    oldPrice: 2000,
    off: 25,
    totalPerItem: 2.0,
    status: 'out-of-stock',
    shipping: 'free',
    freeGift: true,
    inStock: false,
    tags: ['formula', 'milk', 'nutrition'],
    features: ['Essential nutrients', 'Easy to digest', 'Vitamin enriched'],
    relatedProducts: [17, 18, 19],
  },

  // 🧷 Diapers & Wipes
  {
    id: 21,
    category: 'Diapers & Wipes',
    title: 'Eco-friendly Baby Wipes Pack of 3',
    description:
      'Eco-friendly baby wipes that are gentle on skin and environment. Perfect for sensitive skin.',
    rating: 4,
    images: [recommendedImage1, recommendedImage2, recommendedImage3],
    newPrice: 800,
    promotion: {
      offers: [
        '• Buy 02 boxes get a Snack Tray',
        '• Buy 04 boxes get a free Block Toys',
      ],
      expiry: '9:00pm, 25/5/2024',
    },
    oldPrice: 1000,
    off: 10,
    totalPerItem: 1.5,
    status: 'out-of-stock',
    shipping: 2.2,
    freeGift: false,
    inStock: false,
    tags: ['wipes', 'eco-friendly', 'sensitive'],
    features: ['Biodegradable', 'Alcohol-free', 'Gentle on skin'],
    relatedProducts: [6, 25, 4],
  },

  // 👶 Infant
  {
    id: 26,
    category: 'Infant',
    title: 'Infant Stroller Comfort Seat',
    description:
      'Comfortable infant stroller with adjustable seat. Perfect for walks and outdoor activities.',
    rating: 5,
    images: [recommendedImage2, recommendedImage3, recommendedImage4],
    newPrice: 5000,
    oldPrice: 6500,
    off: 18,
    totalPerItem: 1.8,
    status: 'new',
    shipping: 'free',
    freeGift: true,
    inStock: true,
    tags: ['stroller', 'infant', 'comfort'],
    features: ['Adjustable seat', 'Storage basket', 'Sun canopy'],
    relatedProducts: [31, 33, 1],
  },

  // 🛞 Strollers
  {
    id: 31,
    category: 'Strollers',
    title: 'Foldable Stroller Lightweight Design',
    description:
      'Lightweight foldable stroller for easy travel and storage. Perfect for urban families.',
    rating: 5,
    images: [recommendedImage4, recommendedImage5, recommendedImage6],
    newPrice: 7000,
    oldPrice: 9000,
    off: 22,
    totalPerItem: 2.4,
    status: 'out-of-stock',
    shipping: 2.2,
    freeGift: true,
    inStock: false,
    tags: ['stroller', 'foldable', 'lightweight'],
    features: ['One-hand fold', 'Lightweight frame', 'All-terrain wheels'],
    relatedProducts: [26, 33, 36],
  },

  // 🎒 Baby Out
  {
    id: 36,
    category: 'Baby Out',
    title: 'Travel Kit for Baby Essentials',
    description:
      'Complete travel kit containing all baby essentials for outings. Compact and organized.',
    rating: 4,
    images: [recommendedImage5, recommendedImage1, recommendedImage2],
    newPrice: 1600,
    oldPrice: 1900,
    off: 15,
    totalPerItem: 1.7,
    shipping: 'free',
    freeGift: false,
    inStock: true,
    tags: ['travel', 'kit', 'essentials'],
    features: ['Compact design', 'Multiple compartments', 'Water-resistant'],
    relatedProducts: [37, 38, 39],
    promotion: {
      offers: [
        '• Buy 02 boxes get a Snack Tray',
        '• Buy 04 boxes get a free Block Toys',
      ],
      expiry: '9:00pm, 25/5/2024',
    },
  },
];

// // Helper function to get product by ID
// export const getProductById = (id: number): RecommendedDataType | undefined => {
//   return RecommendedData.find((product) => product.id === id);
// };

// // Helper function to get related products
// export const getRelatedProducts = (
//   productId: number
// ): RecommendedDataType[] => {
//   const product = getProductById(productId);
//   if (!product || !product.relatedProducts) return [];

//   return product.relatedProducts
//     .map((id) => getProductById(id))
//     .filter((product): product is RecommendedDataType => product !== undefined);
// };

// // Helper function to get products by category
// export const getProductsByCategory = (
//   category: string
// ): RecommendedDataType[] => {
//   return RecommendedData.filter(
//     (product) => product.category.toLowerCase() === category.toLowerCase()
//   );
// };

// // Helper function to get all categories
// export const getAllCategories = (): string[] => {
//   return Array.from(
//     new Set(RecommendedData.map((product) => product.category))
//   );
// };

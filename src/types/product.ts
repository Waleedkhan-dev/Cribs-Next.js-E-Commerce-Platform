import { StaticImageData } from 'next/image';

export interface Product {
  id: number;
  item?: number;
  title: string;
  image?: StaticImageData;
  price?: number;
  quantity?: number;
  star?: string;
  rating?: number;
  status?: string;
  images: string[];
  newPrice?: number;
  oldPrice?: number;
  products?: Product[];
  off?: number;
  totalPerItem?: number;
  description?: string;
  RecommendedDataType?: string[];
}

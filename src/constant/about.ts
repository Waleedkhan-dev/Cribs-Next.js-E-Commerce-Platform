import { StaticImageData } from 'next/image';
import leader1 from '../../public/about/le1.png';
import leader2 from '../../public/about/le2.png';
import leader3 from '../../public/about/le3.png';
import leader4 from '../../public/about/le4.png';
import leader5 from '../../public/about/le5.png';

export interface AboutMissionDataType {
  title?: string;
  description?: string;
}

export const AboutMisstioData: AboutMissionDataType = {
  title: 'Our Mission and Vision',
  description:
    'Nam maximus nunc a augue pulvinar, non euismod mauris tempus. Cras non elit vel magna molestie pellentesque in eu dui. Donec laoreet quis erat vitae finibus. Vestibulum enim eros, porta eget quam et, euismod dictum elit. Nullam eu tempus magna. Fusce malesuada nisi id felis placerat porta vel sed augue. Vivamus mollis mauris vitae rhoncus egestas. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
};

export interface HistoryItemType {
  date?: number;
  invent?: string;
}

export interface HistoryDataType {
  title?: string;
  description?: string;
  datePerformance?: HistoryItemType[];
}
interface LeaderDataType {
  image: StaticImageData;
  name: string;
  title: string;
}

export const HistoryData: HistoryDataType = {
  title: 'From a retail store to the global chain of stores',
  description:
    'Pellentesque laoreet justo nec ex sodales euismod. Aliquam orci tortor, bibendum nec ultricies ac, auctor nec purus. Maecenas in consectetur erat.',
  datePerformance: [
    { date: 1997, invent: 'A small store located in Brooklyn Town, USA' },
    { date: 2003, invent: 'Expanded to 5 new states across the USA' },
    { date: 2008, invent: 'Launched our first online marketplace' },
    { date: 2013, invent: 'Reached 1 million customers worldwide' },
    { date: 2018, invent: 'Opened international branches' },
    { date: 2021, invent: 'Introduced eco-friendly product lines' },
    { date: 2023, invent: 'Partnered with global tech innovators' },
    { date: 2025, invent: 'Operating in 25+ countries globally' },
  ],
};

export const LeaderShipData: LeaderDataType[] = [
  { image: leader1, name: 'Alice Johnson', title: 'CEO' },
  { image: leader2, name: 'Michael Brown', title: 'COO' },
  { image: leader3, name: 'Sarah Lee', title: 'Head of Product' },
  { image: leader4, name: 'David Kim', title: 'CMO' },
  { image: leader5, name: 'Emma Davis', title: 'CTO' },
  { image: leader1, name: 'Alice Johnson', title: 'CEO' },
  { image: leader2, name: 'Michael Brown', title: 'COO' },
  { image: leader3, name: 'Sarah Lee', title: 'Head of Product' },
  { image: leader4, name: 'David Kim', title: 'CMO' },
  { image: leader5, name: 'Emma Davis', title: 'CTO' },
];

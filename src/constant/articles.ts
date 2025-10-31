import { StaticImageData } from 'next/image';
import art1 from './../../public/articals/art1.jpg';
import art2 from './../../public/articals/art2.jpg';
import art3 from './../../public/articals/art3.jpg';
import art4 from './../../public/articals/art4.jpg';

interface ArrivalCardProps {
  image: StaticImageData;
  title: string;
  timeRequired: string;
}

export const articles: ArrivalCardProps[] = [
  {
    image: art1,
    title: 'Omicron in Kids: Here’s what parents should know',
    timeRequired: '45 Minutes ago in Experience',
  },
  {
    image: art2,
    title: 'Fun facts about January Babies',
    timeRequired: '1 Day ago in Life Style',
  },
  {
    image: art3,
    title: 'Insight into dadliness',
    timeRequired: '2 Days ago in Infant',
  },
  {
    image: art4,
    title: 'Your handy guide to revamp the nursery',
    timeRequired: '2 Days ago in Pregnancy & Postpartum',
  },
  {
    image: art1,
    title: 'Omicron in Kids: Here’s what parents should know',
    timeRequired: '45 Minutes ago in Experience',
  },
  {
    image: art2,
    title: 'Fun facts about January Babies',
    timeRequired: '1 Day ago in Life Style',
  },
  {
    image: art3,
    title: 'Insight into dadliness',
    timeRequired: '2 Days ago in Infant',
  },
  {
    image: art4,
    title: 'Your handy guide to revamp the nursery',
    timeRequired: '2 Days ago in Pregnancy & Postpartum',
  },
  {
    image: art1,
    title: 'Omicron in Kids: Here’s what parents should know',
    timeRequired: '45 Minutes ago in Experience',
  },
  {
    image: art2,
    title: 'Fun facts about January Babies',
    timeRequired: '1 Day ago in Life Style',
  },
  {
    image: art3,
    title: 'Insight into dadliness',
    timeRequired: '2 Days ago in Infant',
  },
  {
    image: art4,
    title: 'Your handy guide to revamp the nursery',
    timeRequired: '2 Days ago in Pregnancy & Postpartum',
  },
];

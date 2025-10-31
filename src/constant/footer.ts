interface FooterLink {
  label: string;
  href: string;
}

interface FooterDataType {
  title: string;
  links: FooterLink[];
}

export const FooterData: FooterDataType[] = [
  {
    title: 'Top Categories',
    links: [
      {
        label: 'Pregnancy & Postpartum',
        href: '/categories/pregnancy-postpartum',
      },
      { label: 'Milks & Foods', href: '/categories/milks-foods' },
      { label: 'Diapers & Wipes', href: '/categories/diapers-wipes' },
      { label: 'Infant', href: '/categories/infant' },
      { label: 'Eat and drink', href: '/categories/eat-drink' },
      { label: 'Baby fashion', href: '/categories/baby-fashion' },
      { label: 'Baby Out', href: '/categories/baby-out' },
      { label: 'Toys & study', href: '/categories/toys-study' },
      {
        label: 'Strollers, Crib, Chair',
        href: '/categories/strollers-crib-chair',
      },
      { label: 'Wash & Bath', href: '/categories/wash-bath' },
      { label: 'HomeWare', href: '/categories/homeware' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Swatbabymall', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Career', href: '/career' },
      { label: 'Blog', href: '/blog' },
      { label: 'Sitemap', href: '/sitemap' },
      { label: 'Store Locations', href: '/stores' },
    ],
  },
  {
    title: 'Help & Support',
    links: [
      { label: 'Customer Service', href: '/support/customer-service' },
      { label: 'Policy', href: '/policy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Track Order', href: '/order-tracking' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'My Account', href: '/account' },
      { label: 'Product Support', href: '/support/product' },
    ],
  },
  {
    title: 'Partners',
    links: [
      { label: 'Become Seller', href: '/partners/become-seller' },
      { label: 'Affiliate', href: '/partners/affiliate' },
      { label: 'Advertise', href: '/partners/advertise' },
      { label: 'Partnership', href: '/partners' },
      { label: 'Care Services', href: '/partners/care-services' },
    ],
  },
];

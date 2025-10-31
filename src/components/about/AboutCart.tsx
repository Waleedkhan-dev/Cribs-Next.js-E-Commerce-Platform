const AboutCart = () => {
  interface AboutDataType {
    title: string;
    description: string;
  }

  const aboutData: AboutDataType[] = [
    {
      title: '100% Authentic Products',
      description:
        'Swoo Tech Mart only distributes authorized products and guarantees quality. We ensure every item meets premium standards and customer trust.',
    },
    {
      title: 'Fast & Secure Delivery',
      description:
        'Get your orders delivered quickly and safely with our trusted logistics partners. We value your time and satisfaction.',
    },
    {
      title: '24/7 Customer Support',
      description:
        'Our dedicated support team is always ready to assist you with any queries, ensuring a seamless shopping experience.',
    },
  ];

  return (
    <div className='py-16 '>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
          {aboutData.map((item, index) => (
            <div
              key={index}
              className='group bg-white rounded   flex flex-col gap-12 p-4'
            >
              <div className='flex items-center justify-between mb-4'>
                <h3 className='text-lg w-[170px]  font-semibold text-gray-900 group-hover:text-aqua transition-colors'>
                  {item.title}
                </h3>
                <div className='h-10 w-10 rounded-full bg-aqua flex items-center justify-center'></div>
              </div>
              <p className='text-gray-600 text-sm leading-relaxed'>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutCart;

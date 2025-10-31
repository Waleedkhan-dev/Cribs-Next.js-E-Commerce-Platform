import React from 'react';

type ContainerProps = {
  children: React.ReactNode;
};

const Container = ({ children }: ContainerProps) => {
  return <div className='w-[80%] h-auto mx-auto'>{children}</div>;
};

export default Container;

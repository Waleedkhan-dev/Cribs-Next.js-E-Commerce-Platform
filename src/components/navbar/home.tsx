import MainNavbar from './MainNavbar';
import TopNavbar from './TopNavbar';

const home = () => {
  return (
    <div className='sticky top-0 z-[8888]'>
      <TopNavbar />
      <MainNavbar />
    </div>
  );
};
export default home;

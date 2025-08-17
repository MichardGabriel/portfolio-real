// links

import Link from "next/link";

import { 
  RiGithubLine,
  RiFacebookLine, 
  RiLinkedinLine, 
  Ri} from 'react-icons/ri';

const Socials = () => {
  return <div className="flex items-center text-lg gap-x-5">
    <Link href={'https://github.com/MichardGabriel'} className="transition-all duration-300 hover:text-accent">
      <RiGithubLine />
    </Link>
    <Link href={'https://web.facebook.com/michard.gabriel.rakotoarimanana'} className="transition-all duration-300 hover:text-accent">
      <RiFacebookLine />
    </Link>
    <Link href={'https://www.linkedin.com/in/michard-gabriel'} className="transition-all duration-300 hover:text-accent">
      <RiLinkedinLine />
    </Link>
    
  
  </div>;
};

export default Socials;

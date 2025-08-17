import Image from "next/image";

// next link
import Link from 'next/link';

//components and motion

import Socials from '../components/Socials';
import { motion } from "framer-motion";
import { fadeIn } from "variants";
const Header = () => {
  return < motion.header
   variants={fadeIn('right', 0.6)}
              initial="hidden"
              animate="show"
              exit="hidden"
  className="absolute z-30 w-full flex items-center px-16 xl:px-0 xl:h-[90px]">
    <div className="container mx-auto"> 
      <div className="flex flex-col justify-between py-8 lg:flex-row gap-y-6">
        {/*  logo */} 
        <Link href=''>
        
        <Image src={'/logo.svg'} 
        width={500} 
        height={200}
        alt="Logo"
        priority={true}/>
        </Link>
         <Socials />
      </div>
    
    </div>
    </motion.header>;
};

export default Header;

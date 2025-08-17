
import ParticlesContainer from '../../components/ParticlesContainer';
import ProjectsBtn from '../../components/ProjectsBtn';
import Avatar from '../../components/Avatar';

// framer motion

import { motion } from "framer-motion";

import { TypeAnimation } from "react-type-animation";

import { FaLightbulb} from 'react-icons/fa';

// variants.js

import { fadeIn } from "../../variants";

const Home = () => {
  return (
  <div className="h-full bg-primary/60">
    {/* text */}
    <div className="w-full h-full bg-gradient-to-r from-primary/10 via-black/30 to-black/10">
      <div className="container flex flex-col justify-center h-full mx-auto text-center xl:pt-40 xl:text-left">
        {/* title */}
        <motion.h1 
        variants={fadeIn('down', 0.2)}
        initial="hidden" 
        animate="show"
        exit="hidden"
        className="h1">
         🚀 Hello <br /> I&rsquo;m{' '} 
          <TypeAnimation 
          sequence={[
            "Michard Gabriel",
            1000,
            "Web Developer",
            1000,
            "UI/UX Designer",
            1000,
            "DevOPS",
            1000,
            "IT Admin",
            1000,
            "Mobile Developer",
            1000,
          ]}
          wrapper="span"
          speed={60}
          repeat={Infinity}
          className="text-accent"
          />
        </motion.h1>
        {/* subtitle */}
        <motion.p
        variants={fadeIn('down', 0.3)}
        initial="hidden" 
        animate="show"
        exit="hidden"
        className="max-w-sm mx-auto mb-10 xl:max-w-xl xl:mx-0 xl:mb-16">
           
<FaLightbulb className="inline mr-2 text-xl text-yellow-500" />A passionate hybrid IT engineer:blending system administration and software development to build smart, efficient, and future-proof solutions.

        </motion.p>


        {/* btn */}
        <div className="relative flex justify-center xl:hidden">
          <ProjectsBtn />
        </div>


        <motion.div 
        variants={fadeIn('down', 0.4)}
        initial="hidden" 
        animate="show"
        exit="hidden"
        className="hidden xl:flex">
          <ProjectsBtn />
        </motion.div>


      </div>

      {/* image */}
      <div className="w-[1200px] h-full absolute right-0 bottom-0">
         {/* bg img */}
         <div className="absolute w-full h-full bg-none xl:bg-explosion xl:bg-cover xl:bg-right xl:bg-no-repeat mix-blend-color-dodge translate-z-0"></div>
         {/* particles  */}
        <ParticlesContainer />
 

         {/* avatar img */}
      
      <motion.div
      variants={fadeIn('up', 0.5)}
        initial="hidden" 
        animate="show"
        exit="hidden"
        transition={{duration: 1, ease: 'easeInOut'}} 
      className="w-full h-full max-w-[450px] max-h-[600px] absolute -bottom-32 lg:bottom-0 lg:right-[15%]">
      
        <Avatar />
      </motion.div>
      </div>
    </div>
  </div>
  );
};

export default Home;

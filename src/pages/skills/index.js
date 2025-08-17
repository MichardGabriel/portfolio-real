
// components
import SkillsSlider from '../../../components/skills/SkillsSlider.jsx';
import Bulb from '../../../components/Bulb.js';
import Circles from '../../../components/Circles.js';

// framer motion

import { motion } from 'framer-motion';
import {fadeIn} from '../../../variants.js';


 const Services = () => {
  return (
  
  <div className='flex items-center h-full bg-primary/30 py-36'>
    <Circles />
    <div className='container mx-auto'>
      <div className='flex flex-col xl:flex-row gap-x-8'>
        {/* text */}
        <div className='text-center flex xl:w-[30vw] flex-col lg:text-left mb-4 xl:mb-0'>
        <motion.h2 variants={fadeIn('up', 0.2)}
          initial="hidden"
          animate="show"
          exit="hidden"
           className='h2 xl:mt-8'
           >
            My skills <span className='text-accent'>.</span>
        </motion.h2>
        <motion.p 
          variants={fadeIn('up', 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className='mb-4 max-w-[400px] mx-auto lg:mx-0'>These are the skills that drive my work and fuel my passion for growth.</motion.p>
        </div>
        <motion.div 
          variants={fadeIn('down', 0.6)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className='w-full xl:max-w-[65%]'>
          <SkillsSlider/>
        </motion.div>
        {/* slider */}
        
      </div>
    </div>
    <Bulb />
  </div>
  );
};

export default Services;

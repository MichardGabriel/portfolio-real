
// components
import WorkSlider from '../../../components/work/WorkSlider';
import Bulb from '../../../components/Bulb';
import Circles from '../../../components/Circles';

// framer motion

import { motion } from 'framer-motion';
import {fadeIn} from '../../../variants';


const Work = () => {
  return (
    <div className="relative flex items-start justify-center py-28 bg-primary/30 md:py-28 xl:py-36">
      <Circles />

      <div className="container flex flex-col items-center mx-auto xl:items-start">
        {/* Titre centré */}
        <motion.h2
          variants={fadeIn('up', 0.2)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="w-full mb-6 text-center h2 md:mb-10 xl:mb-12"
        >
          My Work <span className="text-accent">.</span>
        </motion.h2>

        {/* Slider : full width mobile, aligné ligne sur desktop */}
        <motion.div
          variants={fadeIn('right', 0.6)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="w-full xl:flex xl:justify-start xl:max-w-[80%]"
        >
          <WorkSlider />
        </motion.div>
      </div>

      <Bulb />
    </div>
  );
};

export default Work;

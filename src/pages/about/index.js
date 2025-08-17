import React, { useState} from 'react';

// images

import Image from 'next/image';
// icons
import {
  FaLightbulb,
  FaGraduationCap,
  FaBasketballBall,
  FaVolleyballBall,
  FaFutbol,
  FaFilm,
  FaHeart,
  FaBalanceScale,
  FaMountain,
  FaHandsHelping,

} from "react-icons/fa";

import { GiBrain, GiNestedHearts, GiNinjaHead, GiGamepad} from "react-icons/gi";


//  data
const aboutData = [
 
   {
    title: 'education',
    info: [
      { 
        title: 'General Computer Engineer with a merit of Good',
        img: '/logoENI.png',
        stage: ' 09 Mai 2025' 
      },
      { 
        title: 'General computer science degree with a merit of Good',
        img: '/logoENI.png',
        stage: '2023' 
      },
     
    ],
  },
  {
    title: 'authenticity',
    info: [
      {
        title: 'Passion',
        icon:[FaHeart],
      },
        {
        title: 'Rigorous',
        icon:[FaBalanceScale],
      },
        {
        title: 'Persistent',
        icon:[FaMountain],
      },
        {
        title: 'Dutiful',
        icon:[FaHandsHelping],
      },
      {
        title: 'Analytical spirit',
        icon:[GiBrain],
      },
      {
        title: 'Adaptability',
        icon:[GiNestedHearts],
      },
    ]
  },
   {
    title: 'interests',
    info: [
       { 
        title: 'Soccer',
        icon: [FaFutbol], 
      },
      { 
        title: 'Basketball',
        
        icon: [FaBasketballBall], 
      },
       { 
        title: 'VolleyBall',
        
        icon: [FaVolleyballBall], 
      },
      { 
        title: 'Cinema', 
       
        icon: [FaFilm] 
      },
       { 
        title: 'Anime',
        icon: [GiNinjaHead], 
      },
      { 
        title: 'Pubg',
        icon: [GiGamepad], 
      },
    ],
  },
  {
    title: 'Languages',
    info: [
      { 
        title: 'English',
        
        stage: ' Good' 
      },
      { 
        title: 'French',
        
        stage: 'Good' 
      },
      { 
        title: 'Malagasy',
        stage: 'Very Good' 
      },
    ]
  },
 
];

//components

import Avatar from '../../../components/Avatar';
import Circles from '../../../components/Circles';

// framer motion

import {motion} from 'framer-motion';
import { fadeIn } from '../../../variants';

import CountUp from 'react-countup';
import Bulb from '../../../components/Bulb';

const About = () => {
  const [index, setIndex] = useState(0);
  
  return (
  <div className='h-full py-32 text-center bg-primary/30 xl:text-left '>
    <Circles />
    {/* avatar img */}
    <motion.div 
    variants={fadeIn('right', 0.2)}
    initial="hidden"
    animate="show"
    exit='hidden'
    className='hidden xl:flex absolute bottom-0 -left-[370px]'>
      <Avatar />
    </motion.div>

    <div className='container flex flex-col items-center h-full mx-auto xl:flex-row gap-x-6'>
      {/*  text */}

      <div className='flex flex-col justify-center flex-1'>
        <motion.h2  
        variants={fadeIn('right', 0.2)}
        initial="hidden"
        animate="show"
        exit='hidden'
        className='h2 '
        >As a hybrid <span className='text-accent'>Engineer</span> </motion.h2>
        <motion.p 
         variants={fadeIn('right', 0.4)}
        initial="hidden"
        animate="show"
        exit='hidden'
        className='max-w-[400px] mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0'>
<br/>
<FaLightbulb className="inline text-yellow-500"/> My approach: efficiency, reliability, security.


        </motion.p>
        {/* counters*/}
        <motion.div 
         variants={fadeIn('right', 0.6)}
        initial="hidden"
        animate="show"
        exit='hidden'
        className='hidden mx-auto mb-8 md:flex md:max-w-xl xl:max-w-none xl:mx-0'> 
          <div className='flex flex-1 xl:gap-x-6'>


            {/*experience */}
            <div className='relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0'>
            <div className='mb-2 text-2xl font-extrabold xl:text-4xl text-accent'>
              <CountUp start={0} end={1} duration={5} /> +
            </div>
            <div className='text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]'>Years of experience</div>
            </div>


           {/*  clients */}
             <div className='relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0'>
            <div className='mb-2 text-2xl font-extrabold xl:text-4xl text-accent'>
              <CountUp start={0} end={92} duration={5} />%
            </div>
            <div className='text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]'>Positive feedback</div>
            </div>


              {/*  projects */}
              <div className='relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0'>
            <div className='mb-2 text-2xl font-extrabold xl:text-4xl text-accent'>
              <CountUp start={0} end={10} duration={5} />+
            </div>
            <div className='text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]'>Finished projects</div>
            </div>

           
          </div>
        </motion.div>
      </div>

      {/* info */}
      <motion.div
        variants={fadeIn('left', 0.4)}
        initial="hidden"
        animate="show"
        exit='hidden'className='flex flex-col w-full xl:max-w-[48%] h-[350px]'>
       <div className='flex mx-auto mb-4 gap-x-4 xl:gap-x-8 xl:mx-0'>
      {aboutData.map((item, itemIndex) => {
      return (
  <div
    key={itemIndex}
    className={`cursor-pointer capitalize xl:text-lg relative 
      after:w-8 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0 
      ${index === itemIndex ? 'text-accent after:w-[100%] after:bg-[#F13024] after:transition-all after:duration-300' : ''}
    `}
    onClick={() => setIndex(itemIndex)}
  >
    {item.title}
  </div>
);
})}

</div>

 {aboutData[index].title === 'interests' || aboutData[index].title === 'authenticity'? (
  // Affichage spécial en 2 colonnes
  <div className="grid grid-cols-3 py-1 gap-y-1 xl:py-6 ">
    {aboutData[index].info.map((item, itemIndex) => (
      <div key={itemIndex} className="flex flex-col items-center py-2 xl:py-6 gap-x-2 xl:flex-row xl:flex-wrap xl:justfy-center xl:gap-x-8 xl:gap-y-4">
        <div className="mb-1 font-light md:mb-0">{item.title}</div>
        {item.icon && Array.isArray(item.icon) && (
          <div className="flex gap-x-2">
            {item.icon.map((Icon, idX) => (
              <Icon key={idX} className="text-xl text-accent" />
            ))}
          </div>
        )}
      </div>
    ))}
  </div>
) : (
  // Affichage normal pour les autres catégories
  <div className="flex flex-col items-center py-2 xl:py-6 gap-y-2 xl:gap-y-6 xl:items-start">
    {aboutData[index].info.map((item, itemIndex) => (
      <div key={itemIndex} className="flex flex-col items-center flex-1 md:flex-row max-w-max gap-x-2 text-white/60">
        <div className="mb-0 font-light md:mb-0">{item.title}</div>
        {item.stage && <div>{item.stage}</div>}
        {item.img && (
          <div >
            <Image src={item.img} alt={item.title} width={30} height={20} />
          </div>
        )}
        {item.icon && Array.isArray(item.icon) && (
          <div className="flex gap-x-2">
            {item.icon.map((Icon, idX) => (
              <Icon key={idX} className="text-xl text-accent" />
            ))}
          </div>
        )}
      </div>
    ))}
  </div>
)}


        </motion.div>
      </div>
  <Bulb/>
    </div>
  );

};

export default About;

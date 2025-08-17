// import React
import React, { useState } from 'react';
// icons
import { BsArrowDown, BsArrowRight } from 'react-icons/bs';

// framer
import { motion } from 'framer-motion';

// variants
import { fadeIn } from '../../../variants';

// emailjs
import emailjs from 'emailjs-com';

const Contact = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_bl1p85d",   // Ton service ID
        "template_wdbymdb",  // Ton template ID
        e.target,
        "Iskf-ccmtYvTQEO7H"  // Ta public key
      )
      .then(
        () => {
          console.log("Email envoyé avec succès !");
          setEmailSubmitted(true);
          e.target.reset();
        },
        (error) => {
          console.error("Erreur:", error);
        }
      );
  };

  return (
    <div className='h-full bg-primary/30'>
      <div className='container flex items-center justify-center py-32 mx-auto text-center sm:pt-5 xl:text-left'>
        <div className='flex flex-col w-full max-w-[700px]'>
          {/* Titre */}
          <motion.h2
            variants={fadeIn('up', 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className='text-center h2 sm:mt-20 lg:mt-20 md:mt-30'
          >
            Let&rsquo;s <span className='text-accent'>connect.</span>
          </motion.h2>

          {/* Formulaire */}
          <motion.form
            variants={fadeIn('up', 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className='flex flex-col flex-1 w-full gap-6 mx-auto'
            onSubmit={handleSubmit}
          >
            {/* Nom & Email */}
            <div className='flex w-full gap-x-6 '>
              <input type='text' placeholder='Name' className='input' id='name' required name='name' />
              <input type='email' placeholder='Email' className='input' required name='email' id='email' />
            </div>
            <input type='text' placeholder='Subject' className='input' name='subject' id='subject' />
            <textarea placeholder='Message' className='textarea text-sm sm:text-base p-3 sm:p-4 min-h-[20px] sm:min-h-[100px]' name='message' id='message'></textarea>

            {/* Boutons Let's Talk + Download CV */}
            <div className="flex flex-wrap gap-4">
              {/* Bouton Let's Talk */}
              <button
                type="submit"
                className='flex items-center justify-center px-8 overflow-hidden transition-all duration-300 border rounded-full btn border-white/50 hover:border-accent group'
              >
                <span className='group-hover:-translate-y-[120px] group-hover:opacity-0 transition-all duration-500'>
                  Let&rsquo;s talk
                </span>
                <BsArrowRight className='-translate-y-[120%] opacity-0 group-hover:flex group-hover:-translate-y-0 group-hover:opacity-100 transition-all duration-300 absolute text-[22px]' />
              </button>

              {/* Bouton Download CV */}
              <a
                href="/files/RAKOTOARIMANANA-Michard-Gabriel.pdf"
                download
                className='flex items-center justify-center px-8 overflow-hidden transition-all duration-300 border rounded-full btn border-white/50 hover:border-accent group'
              >
                <span className='group-hover:-translate-y-[120px] group-hover:opacity-0 transition-all duration-500'>
                  Download CV
                </span>
                <BsArrowDown className='-translate-y-[120%] opacity-0 group-hover:flex group-hover:-translate-y-0 group-hover:opacity-100 transition-all duration-300 absolute text-[22px]' />
              </a>
            </div>

            {/* Message de succès */}
            {emailSubmitted && (
              <p className="mt-2 text-sm text-green-500">
                Email sent successfully!
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default Contact;

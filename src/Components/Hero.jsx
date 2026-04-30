import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id='home'
      className='min-h-screen flex items-center pt-24 pb-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-10'>
        
        {/* Left Content */}
        <div className='w-full md:w-1/2 text-center md:text-left'>
          
          <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight'>
            Hi, I'm <span className='text-black'>Mritunjay Kumar</span>
          </h1>

          <h2 className='text-lg sm:text-2xl md:text-3xl font-semibold mb-4'>
            Frontend Developer
          </h2>

          <p className='text-sm sm:text-base md:text-lg text-gray-200 mb-6 md:mb-8 max-w-md mx-auto md:mx-0'>
            I create stunning web experiences with modern technologies and innovative design.
          </p>

          {/* Buttons */}
          <div className='flex flex-col sm:flex-row gap-4 justify-center md:justify-start'>
            
            <a
              href='#projects'
              className='bg-white text-blue-600 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full font-semibold hover:bg-gray-200 transition text-sm sm:text-base text-center'
            >
              View Projects
            </a>

            <a
              href="#contact"
              className='bg-white text-blue-600 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full font-semibold hover:bg-gray-200 transition text-sm sm:text-base text-center'
            >
              Contact Me
            </a>

          </div>
        </div>

        {/* Right Image */}
        <div className='w-full md:w-1/2 flex justify-center'>
          <div className='relative w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-80 lg:h-80'>
            
            {/* Glow Background */}
            <div className='absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 opacity-70 animate-pulse' />

            {/* Image */}
            <motion.img
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className='relative z-10 w-full h-full object-cover rounded-full'
              src={assets.profileImg}
              alt='Profile'
            />

          </div>
        </div>

      </div>
    </motion.div>
  )
}

export default Hero
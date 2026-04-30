import React from 'react'
import { motion } from 'framer-motion'
import { assets, aboutInfo } from '../assets/assets'

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id='about'
      className='py-16 md:py-20 bg-gradient-to-r from-purple-600 to-blue-500 text-white'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        
        {/* Heading */}
        <h2 className='text-2xl sm:text-3xl font-bold text-center mb-2'>
          About Me
        </h2>
        <p className='text-gray-200 text-center max-w-xl mx-auto mb-10 md:mb-16 text-sm sm:text-base'>
          Get to know more about my background and passion.
        </p>

        {/* Main Section */}
        <div className='flex flex-col md:flex-row items-center gap-8 md:gap-10'>
          
          {/* Image */}
          <div className='w-full md:w-1/2'>
            <img
              className='w-full h-auto object-cover rounded-2xl'
              src={assets.profileImg}
              alt="Profile"
            />
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            className='w-full md:w-1/2'
          >
            <div className='rounded-2xl p-4 sm:p-6 md:p-8'>
              
              <h3 className='text-xl sm:text-2xl font-semibold mb-4'>
                My Journey
              </h3>

              <p className='text-gray-300 mb-4 text-sm sm:text-base leading-relaxed'>
                I am a passionate developer with a strong foundation in computer science and a keen interest in creating innovative solutions. My journey in tech started with curiosity about how things work.
              </p>

              <p className='text-gray-300 mb-8 text-sm sm:text-base leading-relaxed'>
                I thrive on solving complex problems and turning ideas into reality. My goal is to contribute to impactful projects.
              </p>

              {/* Cards */}
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6'>
                {aboutInfo.map((data, index) => (
                  <div
                    key={index}
                    className='bg-black bg-opacity-10 rounded-lg p-4 sm:p-6 flex items-center gap-4'
                  >
                    <div className='text-white text-2xl sm:text-3xl'>
                      <data.icon />
                    </div>
                    <h3 className='text-sm sm:text-base font-medium'>
                      {data.title}
                    </h3>
                  </div>
                ))}
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default About
import React from 'react'
import { motion } from 'framer-motion'
import { skills } from '../assets/assets'

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id='skills'
      className='py-16 md:py-20 bg-gradient-to-r from-purple-600 to-blue-500 text-white'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        
        {/* Heading */}
        <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4'>
          My Skills
        </h2>

        <p className='text-gray-200 text-center max-w-xl mx-auto mb-10 md:mb-16 text-sm sm:text-base'>
          Technologies I work with to bring ideas to life
        </p>

        {/* Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
          
          {skills.map((skill, index) => (
            <div
              key={index}
              className='bg-black/10 backdrop-blur-md rounded-xl p-4 sm:p-5 md:p-6 hover:scale-105 transition duration-300'
            >
              
              {/* Icon + Title */}
              <div className='flex items-center mb-4'>
                <skill.icon className='w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mr-4 text-purple-300' />
                <h3 className='text-lg sm:text-xl font-semibold'>
                  {skill.title}
                </h3>
              </div>

              {/* Description */}
              <p className='text-gray-300 text-sm sm:text-base mb-4 leading-relaxed'>
                {skill.description}
              </p>

              {/* Tags */}
              <div className='flex flex-wrap gap-2'>
                {skill.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className='bg-white text-black font-medium px-2.5 py-1 rounded-full text-xs sm:text-sm'
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>
    </motion.div>
  )
}

export default Skills
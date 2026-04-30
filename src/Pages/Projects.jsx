import React from 'react'
import { motion } from 'framer-motion'
import { projects } from '../assets/assets'

const Projects = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='projects'
      className='py-16 md:py-20 bg-gradient-to-r from-purple-600 to-blue-500 text-white'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        
        {/* Heading */}
        <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4'>
          My Projects
        </h2>

        <p className='text-gray-200 text-center max-w-xl mx-auto mb-10 md:mb-16 text-sm sm:text-base'>
          A showcase of my work and accomplishments.
        </p>

        {/* Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
          {projects.map((project, index) => (
            <div
              key={index}
              className='bg-black/10 rounded-xl p-4 sm:p-5 md:p-6 flex flex-col hover:scale-105 transition duration-300 backdrop-blur-md'
            >
              
              {/* Image */}
              <img
                className='w-full h-40 sm:h-44 md:h-48 object-cover rounded-md mb-4'
                src={project.image}
                alt={project.title}
              />

              {/* Title */}
              <h3 className='text-lg sm:text-xl font-semibold mb-2'>
                {project.title}
              </h3>

              {/* Description */}
              <p className='text-gray-300 text-sm sm:text-base mb-4 leading-relaxed'>
                {project.description}
              </p>

              {/* Tags */}
              <div className='flex flex-wrap gap-2 mt-auto'>
                {project.tags?.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className='bg-purple-500/90 text-white text-xs sm:text-sm px-2.5 py-1 rounded-full'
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

export default Projects
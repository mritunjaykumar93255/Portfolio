import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='py-6 sm:py-8 bg-gradient-to-r from-purple-600 to-blue-500 text-white'>
      
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        
        <p className='font-medium text-sm sm:text-base md:text-lg leading-relaxed'>
          © 2026 Created By{" "}
          <Link
            to='/'
            className='font-semibold hover:text-blue-200 transition duration-200'
          >
            Mritunjay Kumar
          </Link>
          . All rights reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className='bg-yellow-400 shadow-md fixed w-full top-0 left-0 z-50'>
      
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-3'>
        
        {/* Logo */}
        <h1 className='font-bold text-lg sm:text-xl md:text-2xl'>
          <Link to='/' className='hover:text-blue-600 transition'>
            Mritunjay Kumar
          </Link>
        </h1>

        {/* Desktop Menu */}
        <div className='hidden md:flex gap-6 text-lg'>
          <Link to='/' className='hover:text-blue-600 hover:underline'>Home</Link>
          <Link to='/about' className='hover:text-blue-600 hover:underline'>About</Link>
          <Link to='/skills' className='hover:text-blue-600 hover:underline'>Skills</Link>
          <Link to='/projects' className='hover:text-blue-600 hover:underline'>Projects</Link>
          <Link to='/contact' className='hover:text-blue-600 hover:underline'>Contact</Link>
        </div>

        {/* Mobile Icon */}
        <div className='md:hidden text-2xl cursor-pointer' onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden bg-yellow-300 px-6 pb-4 flex flex-col gap-4 text-lg'>
          <Link onClick={() => setIsOpen(false)} to='/'>Home</Link>
          <Link onClick={() => setIsOpen(false)} to='/about'>About</Link>
          <Link onClick={() => setIsOpen(false)} to='/skills'>Skills</Link>
          <Link onClick={() => setIsOpen(false)} to='/projects'>Projects</Link>
          <Link onClick={() => setIsOpen(false)} to='/contact'>Contact</Link>
        </div>
      )}

    </nav>
  )
}

export default Navbar
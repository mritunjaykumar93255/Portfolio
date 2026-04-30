import React from 'react'

const ErrorNotFound = () => {
  return (
    <div className='bg-gray-300 min-h-screen flex flex-col justify-center items-center text-center px-4'>
      
      <h1 className='font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl'>
        404
      </h1>

      <p className='mt-4 text-base sm:text-lg md:text-xl text-gray-700'>
        Page Not Found
      </p>

      <a
        href="/"
        className='mt-6 px-5 py-2.5 sm:px-6 sm:py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition text-sm sm:text-base'
      >
        Go Back Home
      </a>

    </div>
  )
}

export default ErrorNotFound
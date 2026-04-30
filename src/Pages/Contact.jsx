import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import emailjs from '@emailjs/browser'

const Contact = () => {
  const form = useRef()
  const [loading, setLoading] = useState(false)

  const sendEmail = (e) => {
    e.preventDefault()
    setLoading(true)

    emailjs.sendForm(
      'service_416falo',     
      'template_sv9xgg8',
      form.current,
      'Z4IhhwXeoTY8ZDGwz' 
    )
    .then(() => {
      alert('✅ Message sent successfully!')
      form.current.reset()
      setLoading(false)
    })
    .catch((error) => {
      alert('❌ Failed to send message')
      console.log(error)
      setLoading(false)
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='contact'
      className='py-16 md:py-20 bg-gradient-to-r from-purple-600 to-blue-500 text-white'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>

        {/* Heading */}
        <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4'>
          Let’s Build Something Great
        </h2>

        <p className='text-center text-gray-200 max-w-xl mx-auto mb-8 md:mb-12 text-sm sm:text-base'>
          Have an idea, project, or just want to say hello? Fill out the form and I’ll get back to you.
        </p>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto'>

          {/* Form */}
          <div className='bg-white/10 backdrop-blur-lg p-5 sm:p-6 md:p-8 rounded-2xl shadow-lg'>
            <form ref={form} onSubmit={sendEmail} className='space-y-5 md:space-y-6'>

              <div>
                <label className='block mb-2 text-sm font-medium'>Your Name</label>
                <input
                  type="text"
                  name="user_name"
                  required
                  placeholder='Enter your name'
                  className='w-full px-4 py-2.5 rounded-lg bg-gray-900 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400'
                />
              </div>

              <div>
                <label className='block mb-2 text-sm font-medium'>Your Email</label>
                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder='Enter your email'
                  className='w-full px-4 py-2.5 rounded-lg bg-gray-900 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400'
                />
              </div>

              <div>
                <label className='block mb-2 text-sm font-medium'>Your Message</label>
                <textarea
                  rows="5"
                  name="message"
                  required
                  placeholder='Enter your message'
                  className='w-full px-4 py-2.5 rounded-lg bg-gray-900 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400'
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2.5 rounded-lg font-semibold transition ${
                  loading
                    ? 'bg-gray-500 cursor-not-allowed'
                    : 'bg-purple-500 hover:bg-purple-600 active:scale-95'
                }`}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>

            </form>
          </div>

          {/* Social Section */}
          <div className='flex flex-col justify-center items-center text-center space-y-5 px-2'>
            <h3 className='text-xl sm:text-2xl font-semibold'>
              Connect With Me
            </h3>

            <p className='text-gray-200'>
              You can also find me on these platforms 👇
            </p>

            <div className='flex gap-5 mt-3'>
              
              <a
                href="https://linkedin.com/in/mritunjay-kumar-3aa9742b6"
                target="_blank"
                rel="noopener noreferrer"
                className='bg-white/10 p-4 rounded-full hover:bg-white/20 transition hover:scale-110'
              >
                <FaLinkedin size={22} />
              </a>

              <a
                href="https://github.com/mritunjaykumar93255"
                target="_blank"
                rel="noopener noreferrer"
                className='bg-white/10 p-4 rounded-full hover:bg-white/20 transition hover:scale-110'
              >
                <FaGithub size={22} />
              </a>

            </div>

          </div>

        </div>
      </div>
    </motion.div>
  )
}

export default Contact
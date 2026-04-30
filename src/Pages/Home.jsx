import React from 'react'
import Hero from '../Components/Hero'
import About from './About'
import Skills from './Skills'
import Projects from './Projects'
import Contact from './Contact'

const Home = () => {
  return (
    <div className='w-full overflow-x-hidden scroll-smooth'>
      
      {/* Sections */}
      <section className='w-full'>
        <Hero />
      </section>

      <section className='w-full'>
        <About />
      </section>

      <section className='w-full'>
        <Skills />
      </section>

      <section className='w-full'>
        <Projects />
      </section>

      <section className='w-full'>
        <Contact />
      </section>

    </div>
  )
}

export default Home
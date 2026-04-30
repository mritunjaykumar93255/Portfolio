import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import About from './Pages/About'
import Skills from './Pages/Skills'
import Projects from './Pages/Projects'
import Certifications from './Pages/Certifications'
import Contact from './Pages/Contact'
import ErrorNotFound from './Pages/ErrorNotFound'
import Hero from './Components/Hero'
import Footer from './Components/Footer'
const App = () => {

  return (
    <div className='bg-[#f9fafb]'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/skills' element={<Skills />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/certifications' element={<Certifications />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='*' element={<ErrorNotFound />}/>
    </Routes>
    <Footer />
    </div>
  )
}

export default App

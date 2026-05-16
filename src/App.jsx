import { useState } from 'react'
import './App.css'
import Navbar from './Components/header';
import Hero from './Components/hero';
import About from './Components/about';
import Amenities from './Components/amenities';
import Gallery from './Components/gallery';
import Contact from './Components/contact';
function App() {

  return (
    <>
     <Navbar/>
     <Hero/>
     <About/>
     <Amenities/>
     <Gallery/>
     <Contact/>
    </>
  )
}

export default App

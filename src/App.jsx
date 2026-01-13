import React, { useState } from 'react'        //rafce is often used to create a lot of components in a single file / as a boilerplate
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Programs from './components/Programs/Programs'
import Title from './components/Title/Title'
import About from './components/About/About'
import Campus from './components/Campus/Campus'
import Testimonials from './components/Testimonials/Testimonials'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import VideoPlayer from './components/videoplayer/videoplayer'


const App = () => {

  const[playVid, setplayVid]=useState(false);
  



  return (
    <div>
      <Navbar/>
      <Hero/>
      <div className="container">
        <About setplayVid={setplayVid}/>
        <Title subTitle='OUR PROGRAM' Title='What We Offer'/>
        <Programs/>
        <Title subTitle='GALLERY' Title='Campus Photos'/>
        <Campus/>
        <Title subTitle='TESTIMONIALS' Title='What Students Say?'/>
        <Testimonials/>
        <Title subTitle='CONTACT US' Title='Get In Touch'/>
        <Contact/>
        <Footer/>
      </div>
      <VideoPlayer playVid={playVid} setplayVid={setplayVid}/>
    </div>
  )
}

export default App

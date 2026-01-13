import React from 'react'
import './Hero.css'
import darkarrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container' id='Hero'>
      <div className='herotext'>
        <h1>BETTER EDUCATION, BETTER WORLD</h1>
        <p>Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education.</p>
        <button className='btn'>Explore more<img src={darkarrow}/></button>
      </div>
    </div>
  )
}

export default Hero

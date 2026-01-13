import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import menu from '../../assets/menu-icon.png'
import { Link } from "react-scroll";

const Navbar = () => {

  const[sticky,setSticky]=useState(false);  /*sticky is a variable, setSticky is a function. sticky has been initialized to false.*/
  useEffect(()=>{                           /* useEffect is used to perform side effects in functional components. Here, it is used to add an event listener to the window object that listens for scroll events. */
    window.addEventListener("scroll",()=>{
      if(window.scrollY>500){
        setSticky(true);
      }else{
        setSticky(false);
      }
    })
  })

  const [mobilemenu,setmobilemenu]=useState(false);
  const togglemenu=()=>{
    if(mobilemenu===false){
      setmobilemenu(true);
    }else{
      setmobilemenu(false);
    }
  }

  return (
    <nav className={`container ${sticky ? 'darknav' : ''}`}>
      <img src={logo} alt="" className='logo'/>
      <ul className={mobilemenu?'':'mobilemenu'}>
        <li><Link to='Hero' smooth={true} offset={0} duration={500}>Home</Link></li>
        <li><Link to='About' smooth={true} offset={-170} duration={500}>About Us</Link></li>
        <li><Link to='Programs' smooth={true} offset={-260} duration={500}>Programs</Link></li>
        <li><Link to='Campus' smooth={true} offset={-275} duration={500}>Campuses</Link></li>
        <li><Link to='Testimonials' smooth={true} offset={-280} duration={500}>Testimonials</Link></li>
        <li><Link to='Contact' smooth={true} offset={-270} duration={500} className='btn'>Contact Us</Link></li>
      </ul>
      <img src={menu} alt="" className='menuicon' onClick={togglemenu}/>
    </nav>
  )
}

export default Navbar
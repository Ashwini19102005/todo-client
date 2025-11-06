import React from 'react'
import './css/HeaderFoot.css'
import logo from './logo.png'
import { Link } from 'react-router-dom'
import Home from './Home'
import Contact from './Contact'
import About from './About'
const Header = () => {
  return (
    <div className='header'>
        <div className='logo-cont'>
        <img src={logo} alt='img' className="logo"/>
        </div>
        <div>
            <ul className='header-item'>
             
             <Link to="/"><li>Home</li></Link>
             <Link to="/contact"><li>Contact</li></Link>
             <Link to="/about"><li>About</li></Link>
            </ul>
        </div>
    </div>
  )
}

export default Header
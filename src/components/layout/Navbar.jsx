import React from 'react'
import { Link } from 'react-router-dom'
import NavButton from '../buttons/NavButton';

const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white flex items-center justify-between pt-8 mx-auto max-w-7xl">
        <div>
            <Link to="/"><img src="./Frame 9.png" alt="logo" /></Link>
        </div>
        <nav className="flex items-center gap-16">
            <ul className='flex gap-10'>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/use-cases">Use Cases</Link></li>
                <li><Link to="/pricing">Pricing</Link></li>
                <li><Link to="/blog">Blog</Link></li>
            </ul>
            <NavButton />
        </nav>
    </div>
  )
}

export default Navbar;
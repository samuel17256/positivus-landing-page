import React from 'react'
import NavButton from '../buttons/NavButton';

const Navbar = () => {
  return (
    <div className="flex items-center justify-between pt-8 mx-auto max-w-7xl">
        <div>
            <img src="./Frame 9.png" alt="logo" />
        </div>
        <nav className="flex items-center gap-16">
            <ul className='flex gap-10'>
                <li>About Us</li>
                <li>Services</li>
                  <li>Use Cases</li>
                <li>Pricing</li>
                  <li>Blog</li>
            </ul>
            <NavButton />
        </nav>
    </div>
  )
}

export default Navbar;
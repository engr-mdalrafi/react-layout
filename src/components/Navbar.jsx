import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <>
      <nav className='w-full py-5 '>
        <ul className='flex justify-center items-center gap-5'>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/layoutTwo">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </>
  )
}

export default Navbar

import React from 'react'
import { Link } from 'react-router'

const SideNav = () => {
  return (
    <>
    <div className='w-[200px] h-screen flex justify-center items-center bg-amber-100 text-xl'>
      <ul>
        <li><Link to="/layoutTwo/location">Location</Link></li>
        <li><Link to="/layoutTwo/phone">Phone</Link></li>
        <li><Link to="/layoutTwo/branch">Branch</Link></li>
      </ul>
    </div>
    </>
  )
}

export default SideNav

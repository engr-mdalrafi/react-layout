import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import SideNav from '../components/SideNav'

const LayoutTwo = () => {
  return (
    <>
    <Navbar/>
    <div className='flex'>
      <SideNav/>
      <Outlet/>
    </div>
    </>
  )
}

export default LayoutTwo

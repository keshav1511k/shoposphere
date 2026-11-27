import React from 'react'
import { NavLink } from 'react-router-dom'
import img1 from '../assets/images/logo.png'
import AdminNavbar from './Admin/AdminNavbar'

const Navbar = () => {

  return (
    <>
      <div className="navbar">
        {/* logo */}
        <div className="logo"><img src={img1} alt="" /></div>

        {/* Navigation Links */}
        <AdminNavbar/>
        
      </div>
    </>
  )
}

export default Navbar

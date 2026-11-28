import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import img1 from '../assets/images/logo.png'
import AdminNavbar from './Admin/AdminNavbar'
import UsersNavbar from './Users/UsersNavbar'

const Navbar = () => {
  const location = useLocation()
  let path = location.pathname
  let bool = path.startsWith('/adminportal')
  return (
    <>
      <div className="navbar">
        {/* logo */}
        <div className="logo"><img src={img1} alt="" /></div>

        {/* Navigation Links */}
        {bool ? <AdminNavbar/> : <UsersNavbar/>}
      </div>
    </>
  )
}

export default Navbar

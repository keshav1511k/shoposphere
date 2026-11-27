import React from 'react'
import { NavLink } from 'react-router-dom'
import img1 from '../assets/images/logo.png'

const Navbar = () => {

  return (
    <>
      <div className="navbar">
        <div className="logo"><img src={img1} alt="" /></div>
        <div className="links">
            <ul>
                <li><NavLink to="/adminportal/" end>Home</NavLink></li>
                <li><NavLink to="/adminportal/products">Products</NavLink></li>
                <li><NavLink to="/adminportal/users">Users</NavLink></li>
                <li><NavLink to="/">Logout</NavLink></li>
            </ul>
        </div>
      </div>
    </>
  )
}

export default Navbar

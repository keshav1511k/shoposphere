import React from 'react'
import { NavLink } from 'react-router-dom'

const AdminNavbar = () => {
  return (
    <>
        {/* Admin Navbar  */}
        <div className="links">
            <ul>
                <li><NavLink to="/adminportal/" end>Home</NavLink></li>
                <li><NavLink to="/adminportal/products">Products</NavLink></li>
                <li><NavLink to="/adminportal/users">Users</NavLink></li>
                <li><NavLink to="/adminportal/orders">Orders</NavLink></li>
                <li><NavLink to="/">Logout</NavLink></li>
            </ul>
        </div>
    </>
  )
}

export default AdminNavbar

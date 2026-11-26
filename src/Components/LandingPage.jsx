import React, { useState } from 'react'
import AdminLogin from './Admin/AdminLogin'
import UsersLogin from './Users/UsersLogin'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  let [bool, setBool] = useState(true)
  let handleBool = () => {
    setBool(!bool)
  }
  return (
    <>
      <div className="landing-page">
        <div className="container">
          <div className="btnbox">
            <button onClick={handleBool} className={bool ? 'left' : 'ryt'}>
              {bool ? "Admin" : "User"}
            </button>
          </div>

          {/* =============== User Login and Admin Login forms =============== */}

          <div className="formbox">
            <h2>{bool ? `Admin Login` : `User's Login`} </h2>
            <div>
              {bool ? <AdminLogin/> : <UsersLogin/>}
            </div>
          </div>
          
          {/* =============== Forgot Password Page =============== */}
          
          <div className="forgotten">
              <Link to = '/forget'>Forgot Password?</Link>
          </div>

        </div>
      </div>
    </>
  )
}

export default LandingPage

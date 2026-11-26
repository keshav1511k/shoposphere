import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AdminLogin = () => {
  let [formData, setFormData] = useState({email : "", password : ""})
  let [errmsz, setErrmsz] = useState('')

  const navigate = useNavigate()

  let handleInput = (e) => {
    let key = e.target.name
    let val = e.target.value
    // console.log(key, val);

    setFormData({
      ...formData,
      [key] : val
    })
    // console.log(key, val);
  }
  // ============= Checking the Credentials Using Hard Coded Values ============= //

  let handleSubmit = (e) => {
    e.preventDefault()
    let input = e.target

    let {email, password} = formData;
    let credentials = {
      admin_email : 'admin@gmail.com',
      admin_password : 'Admin@123'
    }
    let {admin_email, admin_password} = credentials
    let errorborder = `solid 2px red`
    let successborder = `solid 2px green`

    if (email === admin_email){
      input[0].style.border = successborder
      if (password === admin_password){
        input[1].style.border = successborder
        toast.success('Login is Successful')
        setErrmsz('')
        setFormData({email : "", password : ""})
        navigate('/adminportal')
      }else{
        input[1].style.border = errorborder
        toast.error('Password is Invalid')
        setErrmsz(<span style={{color:"red"}}>Password is Invalid</span>)
      }
    }else{
      input[0].style.border = errorborder
      toast.error('Email is Invalid')
      setErrmsz(<span style={{color:"red"}}>Email is Invalid</span>)
    }
  }

  return (
    <>
        <form onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder='Admin Email Address'
              onChange={handleInput}
              name="email"
              value={formData.email}
            />

            <input 
              type="password" 
              placeholder='Enter Password '
              onChange={handleInput}
              name="password"
              value={formData.password}
            />

            <h2>{errmsz}</h2>

            <button>Admin Login</button>
        </form>
    </>
  )
}

export default AdminLogin

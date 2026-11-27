import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const UsersLogin = () => {
  const navigate = useNavigate()

  let [usersData , setUsersData] = useState([])

  const fetchApiData = async () => {
    try{
      let userApi = await axios.get(`http://localhost:4000/users`)
      setUsersData(userApi.data);
    }catch (error) {
      toast.error(`Failed to fetch ${error}`)
    }
  }

  useEffect(()=>{
    fetchApiData()
  },[])

  // Here we collected all users email and password from api.

  let allUsersEmail = usersData.map(elem=>(elem.email))
  let allUsersPassword = usersData.map(elem=>(elem.password))

  // Collect Input values from the input field.

  let [formData, setFormData] = useState({email : "", password : ""})
  let handleInput = (e) =>{
    setFormData({
      ...formData,
      [e.target.name] : e.target.value
    })
  }

  let handleSubmit = (e) =>{
    e.preventDefault()
    let {email, password} = formData;

    // To check the email is present in database or not and target index value.

    let emailIndex = allUsersEmail.indexOf(email)

    if (emailIndex !== -1){
      let userPassword = usersData[emailIndex].password
      if (password === userPassword){
        toast.success('Login Success')
        navigate('/usersportal')
        setFormData({email : "", password : ""})
      }else{
        toast.error('Password is Invalid..')
      }
    }else{
      toast.error('Invalid Email Address..')
    }
  }

  return (
    <>
        <form onSubmit={handleSubmit}>
            <input 
              type="email"
              placeholder='User Email Address'
              onChange={handleInput}
              name='email'
              value={formData.email}
            />
            <input 
              type="password"
              placeholder='Enter Password'
              onChange={handleInput}
              name='password'
              value={formData.password}
            />
            <button>User Login</button>
        </form>
    </>
  )
}

export default UsersLogin

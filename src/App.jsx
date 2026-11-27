import React from 'react'
import './App.css'
import LandingPage from './Components/LandingPage'
import { Route, Routes } from 'react-router-dom'
import PageNotFound from './Components/PageNotFound'
import ForgetPassword from './Pages/ForgetPassword'
import AdminPortal from './Components/Admin/AdminPortal'
import UsersPortal from './Components/Users/UsersPortal'

const App = () => {
  return (
    <>
      <Routes>
        <Route element = {<LandingPage/>} path='/' />
        <Route element = {<AdminPortal/>} path='/adminportal/*' />
        <Route element = {<UsersPortal/>} path='/usersportal/*' />
        
        <Route element = {<ForgetPassword/>} path='/forget' />
        <Route element = {<PageNotFound/>} path='/*' />
      </Routes>
    </>
  )
}

export default App

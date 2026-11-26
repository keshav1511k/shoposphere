import React from 'react'
import { useNavigate } from 'react-router-dom'

const Users = () => {
    const navigate = useNavigate()
  return (
    <div className="users">
        <div className="head">
            <h1>Users</h1>

            <button onClick={()=>navigate('/adminportal/addusers')}>
                Add Users
            </button>
        </div>
    </div>
  )
}

export default Users

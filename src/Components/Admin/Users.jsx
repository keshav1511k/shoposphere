import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Users.css'
import { toast } from 'react-toastify'
import DeleteIcon from '@mui/icons-material/Delete';

const Users = () => {
    const navigate = useNavigate()
    const [users, setUsers] = useState([])
    let fetchUsersApi = async () => {
        let usersApi = await axios.get(`http://localhost:4000/users`)
        setUsers(usersApi.data);
    };

    let handleDelete = async (userId, fnm) => {
        let bool = window.confirm(`Do you want to delete ${fnm}'s data?`)
        if (bool){
            axios.delete(`http://localhost:4000/users/${userId}`);
            // updating the api without reload.

            // way 1.
            setUsers(users.filter(elem=> elem.id !== userId))

            // way 2.
            // await fetchUsersApi()

            toast.success(`${fnm}'s data is Deleted..`)
        }
        else{
            toast.info(`User's data is not Deleted`)
        }
    }

    useEffect(()=>{
        fetchUsersApi();
    },[]);
    
  return (
    <>
        <div className="users">
            <div className="head">
                <h1>User Management</h1>

                <button onClick={()=>navigate('/adminportal/addusers')}>
                    Add Users
                </button>
            </div>

            <div className="display-users">
                {users.length !== 0 ?(<table border={2}>
                <thead>
                    <tr>
                        <th>Sl.no</th>
                        <th>User Name</th>
                        <th>Contact</th>
                        <th>Date of Birth</th>
                        <th>Age</th>
                        <th>Email</th>
                        <th>Password</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((elem, index)=>{
                        let {id,firstname, lastname, contact, dob, email, password} = elem
                        let age = new Date().getFullYear() - dob.slice(0,4)
                        return(
                            <tr key={index}>
                                <th>{index + 1}</th>
                                <th>{`${firstname}  ${lastname}`}</th>
                                <th>{contact}</th>
                                <th>{dob}</th>
                                <th>{age}</th>
                                <th>{email}</th>
                                <th>{password}</th>
                                <th>
                                    <DeleteIcon className='dlt' onClick={()=>handleDelete(id,firstname)}/>
                                </th>
                            </tr>
                        )
                    })}
                </tbody>
            </table>): <h1 style={{textAlign:'center', color:'red'}}>No Users Found</h1>}
            
            </div>
        </div>
    </>
  )
}

export default Users

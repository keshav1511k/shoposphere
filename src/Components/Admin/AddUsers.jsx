import React, { useState } from 'react'
import './AddUsers.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const AddUsers = () => {
    let navigate = useNavigate()
    let [formData, setFormData] = useState({
        firstname : "",
        lastname : "",
        contact : "",
        dob : "",
        email : "",
        password : "",
        cnfpassword : ""
    })

    let handleInput = (e) => {
        let key = e.target.name
        let val = e.target.value
        // console.log(key,val);

        setFormData({
            ...formData,
            [key] : val
        })
    }


    let handleSubmit = async (e) => {
        e.preventDefault()

        // Here we are comparing passwords
        if (formData.password !== formData.cnfpassword) {
            toast.error("Password is not matching!")
            return
        }

        // Remove confirm password from API data
        let { cnfpassword, ...userData } = formData

        try {
            // Send only userData to API
            await axios.post('http://localhost:4000/users', userData)

            toast.success("User is Registered.")
            navigate('/adminportal/users')

            // Reset form
            setFormData({
                firstname: "",
                lastname: "",
                contact: "",
                dob: "",
                email: "",
                password: "",
                cnfpassword: ""
            })

        } catch (error) {
            toast.error(`Network Issue: ${error.message}`)
        } finally {
            console.log("Done!!!")
        }
    }


  return (
    <>
        <div className="add-users">
            <h1>Registration Form</h1>
            <div className="formbox">
                <form onSubmit={handleSubmit}>
                    <label>
                        User Name :
                        <input 
                            type="text" 
                            placeholder='Enter First Name'
                            name = "firstname"
                            value={formData.firstname}
                            onChange={handleInput}
                            required
                        />
                        <input 
                            type="text" 
                            placeholder='Enter Last Name'
                            name = "lastname"
                            value={formData.lastname}
                            onChange={handleInput}
                            required
                        />
                    </label>
                    <label>
                        Contact Number :
                        <input 
                            type="tel" 
                            placeholder='Enter Contact Number'
                            name = "contact"
                            value={formData.contact}
                            onChange={handleInput}
                            required
                        />
                    </label>
                    <label>
                        Date of Birth :
                        <input 
                            type="date" 
                            name = "dob"
                            value={formData.dob}
                            onChange={handleInput}
                            required
                        />
                    </label>
                    <label>
                        Email Address :
                        <input 
                            type="email" 
                            placeholder='Enter Email Address'
                            name = "email"
                            value={formData.email}
                            onChange={handleInput}
                            required
                        />
                    </label>
                    <label>
                         Password :
                        <input 
                            type="password" 
                            placeholder='Enter Password'
                            name = "password"
                            value={formData.password}
                            onChange={handleInput}
                            required
                        />
                    </label>
                    <label>
                         Confirm Password :
                        <input 
                            type="password" 
                            placeholder='Enter Confirm Password'
                            name = "cnfpassword"
                            value={formData.cnfpassword}
                            onChange={handleInput}
                            required
                        />
                    </label>

                    <button>
                        Add Users
                    </button>
                </form>
            </div>
        </div>
    </>
  )
}

export default AddUsers


// Assignment : Confirm Password and in api only add password not confirm password and if password is not matching then show an error using toastify that password is not matching.
import axios from 'axios'
import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import Header from '../components/Header'

const SignUp = () => {
    const navigate = useNavigate()
    const[username,setUserName] = useState('')
    const[email,setEmail] = useState('')
    const[password,setPassword] = useState('')
    const[roles,setRoles] = useState('user')

    const[errors,setErrors] = useState('')

    const handleSubmit = async(e)=>{
        e.preventDefault()
        const userData = {username,password,email,user_type:roles}
        console.log(userData)
        
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/register/',userData)
            console.log('registeration succesfull')
            navigate('/login')
        } catch (error) {
            setErrors(error.response.data)
            console.log(error.response.data)
        }
     
    }

  return (
    <>
    <Header />
<div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-md w-full space-y-8">
        <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Register</h2>
        </div>
        <div className="bg-white rounded-lg shadow-md p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                    <input id="username" type='text' onChange={(e)=>setUserName(e.target.value)} placeholder='Enter username' className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm transition-colors"/>
                </div>
                
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input id="email" type='email' onChange={(e)=>setEmail(e.target.value)} placeholder='Enter email' className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm transition-colors"/>
                </div>
                
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                    <input id="password" type='password' onChange={(e)=>setPassword(e.target.value)} placeholder='Enter password' className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm transition-colors"/>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Role</label>
                    <div className="space-y-3">
                        <label className="flex items-center">
                            <input type="radio" name="role" value="user" checked={roles === 'user'} onChange={(e) => setRoles(e.target.value)} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"/>
                            <span className="ml-3 text-sm text-gray-700">Normal User</span>
                        </label>
                        <label className="flex items-center">
                            <input type="radio" name="role" value="gym_owner" checked={roles === 'gym_owner'} onChange={(e) => setRoles(e.target.value)} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"/>
                            <span className="ml-3 text-sm text-gray-700">Gym Owner</span>
                        </label>
                    </div>
                </div>

                {errors.username && (
                    <div className="rounded-md bg-red-50 p-4">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-red-800">{errors.username}</p>
                            </div>
                        </div>
                    </div>
                )}

                <div>
                    <button type='submit' className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">Register</button>
                </div>
            </form>
        </div>
    </div>
</div>
    </>
  )
}

export default SignUp
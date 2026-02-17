import React, { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import Header from '../components/Header'
const Login = () => {
    const [username,setUserName] = useState('')
    const [password,setPassword] = useState('')
    const [errors,setErrors] = useState('')
    const navigate = useNavigate()
    const handleLogin = async(e)=>{
        e.preventDefault()
        const loginData={username,password}
      
      try {
        const response = await axios.post('http://127.0.0.1:8000/api/token/',loginData)
      console.log('loggin success')
      localStorage.setItem('access',response.data.access)
      localStorage.setItem('refresh',response.data.refresh)
      navigate('/')

        
      } catch (error) {
        setErrors('Invalid credentials')
        console.log(error.response.data.detail)
      }
        
    }
  return (
    <>
       <Header />
<div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-md w-full space-y-8">
        <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                Sign in to your account
            </h2>
        </div>
        <div className="bg-white rounded-lg shadow-md p-8">
            <form onSubmit={handleLogin} className="space-y-6">
                <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                        Username
                    </label>
                    <input 
                        id="username"
                        type='text' 
                        onChange={(e)=>setUserName(e.target.value)} 
                        placeholder='Enter username'
                        className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm transition-colors"
                    />
                </div>
                
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                        Password
                    </label>
                    <input 
                        id="password"
                        type='password' 
                        onChange={(e)=>setPassword(e.target.value)} 
                        placeholder='Enter password'
                        className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm transition-colors"
                    />
                </div>

                <div>
                    <button 
                        type='submit'
                        className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                        Sign In
                    </button>
                </div>

                {errors && (
                    <div className="rounded-md bg-red-50 p-4">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-red-800">{errors}</p>
                            </div>
                        </div>
                    </div>
                )}
            </form>
        </div>
    </div>
</div>

    </>
  )
}

export default Login
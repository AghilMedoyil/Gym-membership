import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import { useContext } from 'react';
import { AuthContext } from '../AuthProvider';

const Header = () => {
    const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext)
    const navigate = useNavigate()
    const [userType,setUserType] = useState('')
    
    const handleLogout = () => {
        localStorage.removeItem('access')
        localStorage.removeItem('refresh')
        setIsLoggedIn(false)
        navigate('/login')
    }

    useEffect(() => {
        setIsLoggedIn(!!localStorage.getItem('access'));
        const token = localStorage.getItem("access");
        if (token) {
          const payload = JSON.parse(atob(token.split('.')[1]));
          console.log('user',payload.user_type)
          setUserType(payload.user_type)
        }
    }, []);


    return (
        <header className="bg-white shadow-lg border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
            
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
                            MyApp
                        </Link>
                    </div>

                    {/* Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        {isLoggedIn ? (
                            <>
                             
                                <Link 
                                    to="/payment/history" 
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                                >
                                    Payment History
                                </Link>
                                
                          
                                {userType == 'admin' && <Link 
                                    to="/users" 
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                                >
                                    Users
                                </Link>}
                                
                              
                                {userType == 'user' &&<Link 
                                    to="/payment" 
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                                >
                                    Payments
                                </Link>}
                                
                            </>
                        ) : null}
                    </nav>

                 
                    <div className="flex items-center space-x-4">
                        {isLoggedIn ? (
                            <button 
                                onClick={handleLogout}
                                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                            >
                                Logout
                            </button>
                        ) : (
                            <>
                                <Link 
                                    to="/login"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                                >
                                    Login
                                </Link>
                                <Link 
                                    to="/signup"
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                >
                                    Signup
                                </Link>
                            </>
                        )}
                    </div>

    
                </div>
            </div>


        </header>
    );
}

export default Header;
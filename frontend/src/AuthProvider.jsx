import { useState,useContext, createContext } from 'react'

const AuthContext = createContext()

const AuthProvider = ({children}) => {

    const [isLoggedIn,setIsLoggedIn] = useState(
    !!localStorage.getItem('access'))
    console.log('got')

  return (
    <AuthContext.Provider value={{isLoggedIn,setIsLoggedIn}}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
export{AuthContext}

import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Header from './Header'

const Users = () => {
  const [users, setUsers] = useState([])

  const API_URL = 'http://127.0.0.1:8000/api/users'

  const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem('access')}`,
  })

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(API_URL, { headers: authHeader() })
        setUsers(response.data)
        console.log(response.data)
      } catch (error) {
        console.error('Failed to fetch users:', error)
      }
    }

    fetchUsers()
  }, [])

  return (
    <>
    <Header />
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">User List</h2>

      <table className="w-full text-left border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 border-b">Username</th>
            <th className="px-4 py-2 border-b">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="hover:bg-gray-50">
              <td className="px-4 py-2 border-b">{u.username}</td>
              <td className="px-4 py-2 border-b">{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  )
}

export default Users

import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import axios from 'axios';

const Home = () => {
  const [name,setName] = useState('')
  const [course,setCourse] = useState('')
  const [age,setAge] = useState(0)
  const [fees,setFees] = useState(0)

  const handleSubmit =async (e)=>{
    e.preventDefault()
    const formData = {name,age,course,fees}
    console.log(formData)
    try {
      
      const response = await axios.post('http://localhost:8000/api/profile/', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('access')}`,
        },formData})
      console.log(response.data)
      
    } catch (error) {
      console.log('error')
    }

  }



  return (
    // <div>
    //   <Header />
    //   <form onSubmit={handleSubmit}>
    //   <input type='text' value={name} onChange={(e)=>setName(e.target.value)} />
    //   <input type='text' value={course} onChange={(e)=>setCourse(e.target.value)} />
    //   <input type='number' value={fees} onChange={(e)=>setFees(parseInt(e.target.value))} />
    //   <input type='number' value={age} onChange={(e)=>setAge(parseInt(e.target.value))} />
    //   <button type='submit'>submit</button>



    //   </form>


    // </div>



    <div>
  <Header />
  
  {/* Centered Container */}
  <div style={{ padding: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: '#eee', minHeight: '100vh' }}>
    
    <h2 style={{ fontFamily: 'sans-serif', color: '#333' }}>Add New Member</h2>

    {/* The Form Box */}
    <form onSubmit={handleSubmit} style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', display: 'flex', flexDirection: 'column', gap: '10px', width: '300px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      
      <input 
        type='text' 
        placeholder="Name"
        value={name} 
        onChange={(e)=>setName(e.target.value)} 
        style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} 
      />

      <input 
        type='text' 
        placeholder="Course"
        value={course} 
        onChange={(e)=>setCourse(e.target.value)} 
        style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} 
      />

      <input 
        type='number' 
        placeholder="Fees"
        value={fees} 
        onChange={(e)=>setFees(parseInt(e.target.value))} 
        style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} 
      />

      <input 
        type='number' 
        placeholder="Age"
        value={age} 
        onChange={(e)=>setAge(parseInt(e.target.value))} 
        style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} 
      />

      <button 
        type='submit' 
        style={{ padding: '10px', backgroundColor: 'black', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        SUBMIT
      </button>

    </form>
  </div>
</div>
  )
}

export default Home
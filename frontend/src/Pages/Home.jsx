import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  const logout = (() => {
    axios.post('http://localhost:4000/logout').then(() => {
      alert("Logout Successfully")
    })
  })
  return (
    <div>
      <section className='bg-green-600 text-white flex justify-between'>
        <h1 className='font-bold text-2xl p-4 m-2 uppercase font-serif '><Link to={'/'}>Car Repair Payment System</Link></h1>
        <ul className='flex gap-4 mr-8 font-bold p-4 m-2 font-serif'>
            <li><Link to={'/car'}>Car</Link></li>
            <li><Link to={'/list'}>Lists</Link></li>
            <li><Link to={'/record'}>Records</Link></li>
            <li><Link to={'/services'}>Services</Link></li>
            <li><Link to={'/payment'}>Payment</Link></li>
            <li><Link to={'/reports'}>Reports</Link></li>
            <li><Link onClick={logout}>Logout</Link></li>
        </ul>
      </section>
  

    </div>
  )
}

export default Home

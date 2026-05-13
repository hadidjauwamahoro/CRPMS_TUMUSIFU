import React from 'react'
import { useState } from 'react'
import axios from 'axios'
function Payment() {
  const [data,setData] = useState({AmountPaid:"",PaymentDate:"",RecordNumber:""})
const handlePayment = (e) => {
  const {name,value} = e.target;
  setData({...data,[name]:value});
}
const handleSubmit = (e) => {
  e.preventDefault();
  try {
    axios.post('http://localhost:4000/payment',data);
    alert('Payment successfully')
    setData({AmountPaid:"",PaymentDate:"",RecordNumber:""});
  } catch (error) {
    alert(error)
  }
}
  return (
    <div>
    <section className='max-w-2xl mx-auto bg-white shadow-md rounded-lg p-8 mt-8'>
        <h1 className='text-center text-xl font-bold text-green-950 p-6'>Paying for the service</h1>
        <form action="" className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit} >
          <div className="flex flex-col">
            <label htmlFor="AmountPaid" className="text-sm font-medium text-gray-700 mb-1">Amount Paid:</label>
            <input type="text" name="AmountPaid" className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-500 outline-none"
            value={data.AmountPaid}
            onChange={handlePayment}
           />
          </div>

          <div className="flex flex-col">
            <label htmlFor="PaymentDate" className="text-sm font-medium text-gray-700 mb-1">Payment Date:</label>
            <input type="date" name="PaymentDate" className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-500 outline-none" 
            value={data.PaymentDate}
            onChange={handlePayment}
          />
          </div>

          <div className="flex flex-col">
            <label htmlFor="RecordNumber" className="text-sm font-medium text-gray-700 mb-1">Record Number:</label>
            <input type="number" name="RecordNumber" className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-500 outline-none"
            value={data.RecordNumber}
            onChange={handlePayment} 
            />
          </div>
          <div className="md:col-span-2 mt-4">
            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-md transition duration-300 shadow-lg">
            Process Payment
            </button>
          </div>
        </form>
    </section>
    </div>
  )
}

export default Payment

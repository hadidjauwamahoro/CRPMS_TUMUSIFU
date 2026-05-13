import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Car() {
    const [data,setData] = useState({PlateNumber:"",Type:"",Model:"",ManufacturingYear:"",DriverPhone:"",MechanicName:""})
    const handleChange = (e) => {
        const {name,value} = e.target;
        setData({...data,[name]:value});
    }

    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
    try {
        axios.post('http://localhost:4000/car/insert',data)
        alert('Car saved Successfully');
        setData({PlateNumber:"",Type:"",Model:"",ManufacturingYear:"",DriverPhone:"",MechanicName:""})
        navigate('/')
    } catch (error) {
        console.log('error',error);
        
    }
    }
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <section className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-8 mt-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6 uppercase tracking-wide">
          Car Recording In CRPMS
        </h1>
        
        <form action="" className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
          <div className="flex flex-col">
            <label htmlFor="PlateNumber" className="text-sm font-medium text-gray-700 mb-1">Plate Number:</label>
            <input type="text" name="PlateNumber" className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-500 outline-none"
            onChange={handleChange} 
            value={data.PlateNumber}/>
          </div>

          <div className="flex flex-col">
            <label htmlFor="Type" className="text-sm font-medium text-gray-700 mb-1">Car Type:</label>
            <input type="text" name="Type" className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-500 outline-none" 
            onChange={handleChange}
            value={data.Type}/>
          </div>

          <div className="flex flex-col">
            <label htmlFor="Model" className="text-sm font-medium text-gray-700 mb-1">Car Model:</label>
            <input type="text" name="Model" className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-500 outline-none" 
            onChange={handleChange}
            value={data.Model}/>
          </div>

          <div className="flex flex-col">
            <label htmlFor="ManufacturingYear" className="text-sm font-medium text-gray-700 mb-1">Manufacturing Year:</label>
            <input type="date" name="ManufacturingYear" className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-500 outline-none" 
            onChange={handleChange}
            value={data.ManufacturingYear}/>
          </div>

          <div className="flex flex-col">
            <label htmlFor="DriverPhone" className="text-sm font-medium text-gray-700 mb-1">Driver Phone:</label>
            <input type="tel" name="DriverPhone" className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-500 outline-none" 
            onChange={handleChange}
            value={data.DriverPhone}/>
          </div>

          <div className="flex flex-col">
            <label htmlFor="MechanicName" className="text-sm font-medium text-gray-700 mb-1">Mechanic Name:</label>
            <input type="text" name="MechanicName" className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-500 outline-none"
            onChange={handleChange}
            value={data.MechanicName} />
          </div>

          <div className="md:col-span-2 mt-4">
            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-md transition duration-300 shadow-lg">
              Save Car
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default Car

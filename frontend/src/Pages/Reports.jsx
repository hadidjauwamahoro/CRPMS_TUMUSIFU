import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios';
function Reports() {
    const [data,setData] = useState([]);
    useEffect(() => {
        try {
            axios.get('http://localhost:4000/report').then((resp) =>{
            console.log(resp.data.data);
                setData(resp.data.data || [])
            })
        } catch (error) {
            console.log(error);
            
        }
    },[])
  return (
    <div>
      <section>
        <h1 className='text-center font-bold text-xl text-green-900 p-8'>Report of the car and their service record and date</h1>
        <table className="w-full text-left border-collapse p-2">
            <thead>
                <tr className="bg-gray-100 text-fuchsia-950 uppercase text-xs font-bold">
                    <th className="px-6 py-4 font-semibold">Service Name</th>
                    <th className="px-6 py-4 font-semibold">Service Price</th>
                    <th className="px-6 py-4 font-semibold">Plate Number</th>
                    <th className="px-6 py-4 font-semibold">Service Date</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
            {data.length > 0 ? (
            data.map((item,index) => (
                <tr key={index} className="hover:bg-green-50 transition-colors duration-200">
                    <td className="px-6 py-4 text-sm text-gray-600 font-bold">{item.ServiceName}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-medium">{item.ServicePrice} RWF</td>
                    <td className="px-6 py-4 text-sm text-gray-600  font-bold">{item.PlateNumber}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-medium">{new Date(item.ServiceDate).toLocaleDateString()}</td>
                </tr>
            ))) : (
                <tr>
                    <td colSpan="6" className="px-6 py-10 text-center text-gray-500 italic">
                        No  Reports found.
                    </td>
                </tr>)}
            </tbody>
        </table>
      </section>
    </div>
  )
}

export default Reports

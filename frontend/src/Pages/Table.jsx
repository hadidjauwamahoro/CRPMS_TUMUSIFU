import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'

function Table() {
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:4000/car/get')
            .then((resp) => {
                console.log(resp.data);
                // Ensure we default to an empty array if results is missing
                setData(resp.data.results || []); 
            })
            .catch((error) => {
                console.log(error);
            })
    }, [])

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-green-600">
                    <h2 className="text-xl font-bold text-white">Car Records List</h2>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-gray-700 uppercase text-xs tracking-wider">
                                <th className="px-6 py-4 font-semibold">Plate No.</th>
                                <th className="px-6 py-4 font-semibold">Type</th>
                                <th className="px-6 py-4 font-semibold">Model</th>
                                <th className="px-6 py-4 font-semibold">Manufacture Year</th>
                                <th className="px-6 py-4 font-semibold">Driver Phone</th>
                                <th className="px-6 py-4 font-semibold">Mechanic Name</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {data.length > 0 ? (
                                data.map((item, index) => (
                                    <tr key={index} className="hover:bg-green-50 transition-colors duration-200">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.PlateNumber}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{item.Type}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{item.Model}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {/* Formatting date if needed */}
                                            {new Date(item.ManufacturingYear).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{item.DriverPhone}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{item.MechanicName}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-gray-500 italic">
                                        No car records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>  
    )
}

export default Table

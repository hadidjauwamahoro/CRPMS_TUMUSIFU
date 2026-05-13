import React from 'react'
import Image from '../assets/hambad.jpg';
import Image2 from '../assets/download.jpg';
import Image3 from '../assets/download (1).jpg';
function Body() {
  return (
          <div>
    <h1 className='text-center font-bold text-red-900 mt-12 text-3xl p-8 uppercase font-serif'>Car Repair Payment Management System</h1>
<p className='text-center font-bold p-2 font-serif '>CRPMS is system used to manage the car repair and it's payment which is directly recorded in the database and helps the Manager manages the business works</p>
<div className='flex ml-14'>
            <img src={Image} alt="" className='w-[23rem] h-80 rounded items-center p-8 justify-center ' />
            <img src={Image2} alt="" className='w-[23rem] h-80 rounded  items-center p-8 justify-center ' />
            <img src={Image3} alt="" className='w-[23rem] h-80 rounded items-center p-8 justify-center ' />
</div>
      </div>
  )
}

export default Body

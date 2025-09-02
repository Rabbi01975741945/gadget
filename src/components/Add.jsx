import React from 'react'
import { useState, useEffect } from 'react';
import { useLoaderData } from 'react-router-dom';
import { getAddToCartStoredItem, remove } from '../components/share';
import { IoIosBarcode } from "react-icons/io";
import { FaRegTimesCircle } from "react-icons/fa";

const Add = () => {
    const [dash, setDash] = useState([]);
    const [allData, setAllData] = useState([]);
 useEffect(() => {
    fetch('data.json')
    .then(res => res.json())
.then(data => setAllData(data))
 }, [])
  useEffect(() => {
    const LocalData = getAddToCartStoredItem();
    const dashboardData = allData.filter(item => LocalData.includes(item.product_id));
    setDash(dashboardData);
  }, [])
const sum = dash.reduce((accum, prev) => accum + prev.price,0);
 
     const sortByPrice = () => {
    const sort = [...dash].sort((a, b) => b.price - a.price);
    setDash(sort);
  }
   const handleDelete = id => {
   remove(id);
   const remainingData = dash.filter(item => item.product_id !== id);
   setDash(remainingData);
  }
  return (
    <div>
         <div className='flex items-center justify-between w-10/12 mt-6 mx-auto'>
        <h1 className='text-2xl font-bold'>Cart</h1>
        <div className='flex items-center gap-4'>
          <h2 className='text-xl font-semibold'>Total Cost: {sum}</h2>
          <p  onClick={() => sortByPrice()} className='border px-4 py-2 rounded-4xl font-semibold flex items-center gap-4 text-[#9538e2]  '>Sort by Price <IoIosBarcode /></p>
          <button className='btn px-4 py-2 rounded-4xl bg-gradient-to-r from-indigo-500 via-purple-500/75 to-pink-500/55 text-white'>Purchase</button>
        </div>
      </div>
      <div>
        {
          dash.map(item => (
            <div className='flex relative border border-gray-300 gap-10 w-10/12 mx-auto p-4 mt-5 rounded-2xl' key={item.product_id}>
              <div className='w-30 h-30 bg-gray-500 rounded-md '>
                <img src={item.product_image} />
              </div>
              <div className=''>
                <h1 className='text-2xl font-bold'>{item.product_title}</h1>
                <p className='text-gray-600 tracking-[1px]'>{item.description}</p>
                <p className='text-gray-700 font-semibold'>Price: ${item.price}</p>

              </div>
              <div onClick={() => handleDelete(item.product_id)} className='absolute -top-2 text-2xl z-20 text-red-500 -right-1'><FaRegTimesCircle /></div>
            </div>

          ))
        }
      </div>
    </div>
  )
}

export default Add
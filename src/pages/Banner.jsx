import React from 'react'
import banner_image from '../assets/banner.jpg'
import { useLocation } from 'react-router-dom'
const Banner = () => {
    const location = useLocation();
    const currentPath = location.pathname;
    const isDetailsOrDashborad = currentPath === '/details' || currentPath === '/dashboard';
    

  return (
   <div>
     <div className={`text-center h-[450px] ${isDetailsOrDashborad ? 'hidden':'block'} `}>
        <div>
            <h1 className='text-4xl w-7/12  text-white font-bold mt-8 mx-auto'>Upgrade Your Tech Accessorize with Gadget Heaven Accessories</h1>
            <p className='text-lg mt-6 text-white w-7/12 mx-auto'>Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!</p>
            <button className='border px-5 py-2 mt-3 rounded-4xl font-semibold text-white hover:text-[#9538e2] hover:bg-white hover:shadow-[0_0_20px_5px_rgba(255,255,255,0.8)]'>Shop Now</button>
        </div>
        
    </div>

    <div className={`absolute ${isDetailsOrDashborad ? 'hidden':'block'}  w-8/12 left-[50%] translate-x-[-50%] -bottom-40 border-2 border-white p-4 rounded-xl h-[350px]`}>
        <img className='h-full rounded-xl  w-full' src={banner_image} alt="" />
    </div>
   </div>
  )
}

export default Banner
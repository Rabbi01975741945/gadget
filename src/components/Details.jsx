import React, { useContext, useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import { AuthContext } from './AuthProvider';
import { setAdToCartItem } from './share';
  import { ToastContainer, toast } from 'react-toastify';
const Details = () => {
 const data = useLoaderData();
 const {details} = useContext(AuthContext);
const singleData = data.find(item => item.product_id === details);
const {product_id, product_title, product_image, category, price, description, Specification, availability, rating} = singleData;
const handleAdToCart = (id) => {
  toast.success('Added succesfully');
  setAdToCartItem(id);
}
  return (
  <div>
      <div className='bg-[#9538e2] h-[250px]'>
      <h1 className='text-center text-white text-4xl font-bold py-4'>Product Details</h1>
      <p className='w-7/12 text-white mx-auto text-center'>Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!</p>
    </div>
    <div className='bg-white gap-2 z-20 grid grid-cols-12 shadow-xl h-[300px] w-8/12 absolute bottom-18 rounded-2xl left-[50%] translate-x-[-50%]'>
      <div className='col-span-4 p-4'>
        <img src={product_image} alt="" />
      </div>
      <div className='col-span-8 p-4'>
        <h1 className='text-2xl font-bold'>{product_title}</h1>
        <p className='font-semibold text-gray-700'>Price: ${price}</p>
        <p className='bg-green-100 btn rounded-4xl border-green-500 border text-green-500'>{availability ? 'In Stock':'Stock Out'}</p>
        <p className='text-gray-600 tracking-[1px]'>{description}</p>
        <p className='text-gray-700'>Category: {category}</p>
        <hr />
        <div className=''>
          {
            Specification.map((i, idx) => <span key={idx} className='mr-2 text-gray-700'>{i}</span>)
          }
        </div>
        <div className="rating"> Rating: 
  <div className="mask mask-star" aria-label="1 star"></div>
  <div className="mask mask-star" aria-label="2 star"></div>
  <div className="mask mask-star" aria-label="3 star" aria-current="true"></div>
  <div className="mask mask-star" aria-label="4 star"></div>
  <div className="mask mask-star" aria-label="5 star"></div>
</div>
<div className='flex mt-4 gap-4'>
  <button onClick={() => handleAdToCart(product_id)} className='btn'>Add To Cart</button>
  <button className='btn'>WishList</button>
</div>

      </div>
    </div>
     <ToastContainer />
  </div>
  )
}

export default Details
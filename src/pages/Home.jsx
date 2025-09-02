import React, { useContext, useEffect, useState } from 'react'
import { NavLink, useLoaderData, useNavigate } from 'react-router-dom'
import Card from '../components/Card';
 import { ToastContainer, toast } from 'react-toastify';

const Home = () => {
  const [filter, setFilter] = useState('All-Product');
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch('data.json')
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])
  const removeStyle = () => {
    const allBtn = document.getElementsByClassName('same-btn');
    for(const btn of allBtn){
      btn.classList.remove('text-red-500');
    }
  }
 
    
    
  const handleClick = (cat, e) => {
    toast.success('clicked category');
    setFilter(cat);
    removeStyle();
    
   const actualBtn = document.getElementById(`btn-${cat}`);
   actualBtn.classList.add('text-red-500');
  }
  const category = ['All-Product', ...new Set(products.map(item => item.category))];
  const filterData = filter === 'All-Product' ? products : products.filter(item => item.category === filter);


  return (
    <div className='mt-60  '>
      <h1 className='text-center text-4xl font-bold'>Explore Cutting-Edge Gadget:{filterData.length}</h1>
      {/* container div */}
      <div className=' mt-10 gap-3 max-w-10/12 mx-auto flex'>
        {/* category*/}
        <div className='flex w-2/12 flex-col flex-wrap gap-3 mb-6'>
          {
            category.map(cat => (
              <button id={`btn-${cat}`} onClick={() => handleClick(cat)} key={cat} className={`px-4 py-2 rounded-lg border font-medium transition same-btn `}>{cat}</button>))
          }
        </div>
        {/* card */}
        <div className='w-10/12 grid p-2 gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border rounded-md border-gray-400'>
          {
            filterData.map(item => <Card item={item} key={item.product_id}></Card>)
 }


        </div>

      </div>
      <ToastContainer />
    </div>
  )
}

export default Home
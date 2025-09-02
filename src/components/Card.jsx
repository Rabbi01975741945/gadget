import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthProvider';

const Card = ({item}) => {
    const {product_title, product_image, price, product_id} = item;
    const {setDetails, details} = useContext(AuthContext);
  const handleDetails = id => {
    setDetails(id);
  }  
  
  return (

    <div className="card bg-base-100 h-[300px] shadow-sm">
  <figure className='h-[250px]'>
    <img className='object-contain h-[150px]'
      src={product_image}
      alt="Shoes" />
  </figure>
  <div className="p-2">
    <h2 className="card-title">{product_title}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <h1 className='text-green-500'>Price: {price} $</h1>
    <div className="card-actions justify-end">
     <Link onClick={() => handleDetails(product_id)} to={`/details`}> <button  className="btn btn-primary">Details</button></Link>
    </div>
  </div>
</div>
  )
}

export default Card
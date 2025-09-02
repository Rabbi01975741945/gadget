import React from 'react'
import Banner from './Banner'
import { CiShoppingCart } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { NavLink, useLocation } from 'react-router-dom';
const Nav = () => {
    const location = useLocation();
    const currentPath = location.pathname;
    const isDetailsOrDashboard = currentPath === '/details' || currentPath === '/dashboard';
    const links = <>
    <li className={`${isDetailsOrDashboard ?  'text-gray-500':'text-white'}`}><NavLink  to="/" className={({isActive, isPending}) => isPending ? 'pending': isActive ? 'text-red-700': ''}>Home</NavLink></li>
    <li className={`${isDetailsOrDashboard ? 'text-gray-600':'text-white'}`}><a href="#">Statistics</a></li>
    <li className={`${isDetailsOrDashboard ? 'text-gray-600':'text-white'}`}><NavLink to="/dashboard">Dashboard</NavLink></li>
    </>
  return (
 <div className={`max-w-11/12  w-full mx-auto  rounded-xl ${isDetailsOrDashboard ? 'bg-white mt-0':'bg-[#9538e2] mt-8' } `}>
       <div className="navbar  px-8 ">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <a className={`font-bold ${isDetailsOrDashboard ? 'text-black':'text-white'} text-xl`}>Gadget Heaven</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     {links}
    </ul>
  </div>
  <div className="navbar-end">
    <button className={`text-2xl p-1 w-8 h-8 ${location.pathname === '/dashboard' ? 'border-gray-300 border':'border-none'} bg-white p-1 flex justify-center items-center rounded-full mx-2`}><CiShoppingCart /></button>
 <button className={`text-2xl w-8 p-1 h-8 bg-white ${location.pathname === '/dashboard' ? 'border border-gray-300':'border-none'}  flex p-1 justify-center items-center rounded-full mx-2`}><CiHeart /></button>
  </div>
</div>
<Banner></Banner>
 </div>
  )
}

export default Nav
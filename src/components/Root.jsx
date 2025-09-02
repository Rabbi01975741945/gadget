import React from 'react'
import Nav from '../pages/Nav'
import Footer from '../pages/Footer'
import { Outlet } from 'react-router-dom'

const Root = () => {
  return (
    <div>
        <Nav></Nav>
        <Outlet></Outlet>
        <Footer></Footer>
    </div>
  )
}

export default Root
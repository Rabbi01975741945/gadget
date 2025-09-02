import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from '../src/components/Root.jsx'
import Home from '../src/pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'

import AuthProvider from './components/AuthProvider.jsx'
import Details from './components/Details.jsx'
import Add from './components/Add.jsx'


const router = createBrowserRouter([
  {
    path:'/',
    element:<Root></Root>,
    children:[
      {
        path:'/',
        element:<Home></Home>,
        
        children:[
        
         
        ]
        
      },
      {
        path:'/dashboard',
        element:<Dashboard></Dashboard>,
        loader:() => fetch('data.json'),
        children:[
          {
            path:'/dashboard',
            element:<Add></Add>
          }
        ]
      },
      {
        path:'/details',
        element:<Details></Details>,
        loader:() => fetch('data.json')
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
         <RouterProvider router={router}></RouterProvider>

    </AuthProvider>
  </StrictMode>,
)

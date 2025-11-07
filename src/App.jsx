import React, { useEffect , useState} from 'react'
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
import {createBrowserRouter , RouterProvider} from 'react-router'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages//About'
import Contact from './pages/Contact'
import Products from './pages/Products'
import Cart from './pages/Cart'
import axios from 'axios'

const App = () => {
  const [location , setLocation]= useState();
  const getLocation = async() => {
    navigator.geolocation.getCurrentPosition(async (position) =>{
      const {latitude , longitude} = position.coords
      // console.log(latitude , longitude);

       const nominatimURL = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;
    const proxyURL = `https://api.allorigins.win/get?url=${encodeURIComponent(nominatimURL)}`;

    try {
      const res = await fetch(proxyURL);
      const data = await res.json();
      const parsed = JSON.parse(data.contents);
      setLocation(parsed.address);
      // console.log("Location data:", parsed);
      // console.log("Address:", parsed.address);
    } catch (error) {
      console.error("Error fetching location:", error);
    }
    })
  }

  useEffect(() => {
    getLocation()
  },[])

  const router = createBrowserRouter([
    {
      path:'/',
      element:
      <div>
        <Navbar location = {location} />
        <Home />
      </div>
    },
     {
      path:'/about',
      element:
      <div>
        <Navbar />
        <About />
      </div>
    },
     {
      path:'/cart',
      element:
      <div>
        <Navbar />
        <Cart />
      </div>
    },
     {
      path:'/contact',
      element:
      <div>
        <Navbar />
        <Contact />
      </div>
    },
     {
      path:'/products',
      element:
      <div>
        <Navbar />
        <Products />
      </div>
    },
  ])
  return (
  //  <BrowserRouter>
  //  <Navbar />
  //  <Routes>
  //   <Route path='/' element= {<Home />} />
  //   <Route path='/about' element={<About />} />
  //   <Route path = '/contact' element={<Contact />} />
  //   <Route path = '/products' element={<Products />} />
  //   <Route path = '/cart' element={<Cart />} />
  //  </Routes>

  //  </BrowserRouter>
  <RouterProvider router ={router} />
  )
}

export default App
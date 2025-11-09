import React from 'react'
import {Route,Routes} from 'react-router-dom'
import Home from './assets/Home'
import Destinations from './assets/Destinations'
import Navbar from './assets/Navbar'



export default function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/Destinations" element={<Destinations />} />    
      </Routes>
    </div>
  )
}

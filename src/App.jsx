import React from 'react'

import {  Routes, Route,useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import SeatLayout from './pages/SeatLayout'
import MyBookings from './pages/MyBookings'
import Favorite from './pages/Favorite'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
// import { useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'
const App = () => {
  const isAdminRoute = useLocation().pathname.startsWith('/admin')

  return (
  <>
  <Toaster/>
  
  { !isAdminRoute && <Navbar/>}
  <Routes>
    <Route path='/' element={<Home/>}/>
     <Route path='/movies' element={<Movies/>}/>
     <Route path='/movies/:id' element={<MovieDetails/>}/>
     <Route path='/movies/:id/:date' element={<SeatLayout/>}/>
     <Route path='/my-bookings' element={<MyBookings/>}/>
      <Route path='/favorite' element={<Favorite/>}/>
       <Route path='/hero-section' element={<HeroSection/>}/>
  </Routes>
  { !isAdminRoute && <Footer/>}
  
  </>
  )
}
export default App;



// const App = () => {
//   return <h1>Hello Pushpa! React is working 🎉</h1>;
// };

// export default App;

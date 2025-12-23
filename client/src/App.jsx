import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import SignIn from './components/SignIn'
import SignUp from './components/SignUp'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Profile from './components/Profile'
import { useLocation } from "react-router-dom";
import Opportunities from './components/Opportunities'
import HowItWorks from './components/HowItWorks'
import BuildProfilePage from './components/BuildProfilePage'
import Dash from './components/Dash'


const App = () => {

  const location = useLocation();

  const hideNavbar = location.pathname === "/profile" || location.pathname === "/dashboard" || location.pathname === "/create-profile";

  return (

    <>
 {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dash />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/create-profile" element={<BuildProfilePage />} />   
      </Routes> 

      <Footer />
    </>
  )
}

export default App
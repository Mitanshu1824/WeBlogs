import bgImage from './assets/image.png';
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from "react-router-dom";
import Navbar from './pages/Navbar'
import Hero from './components/Hero'
import BlogSection from './components/BlogSection'
import Footer from './components/Footer'


function App() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
    <Navbar />
    <Hero />
    <BlogSection/>
    <Footer/>
    </div>
  )
}

export default App

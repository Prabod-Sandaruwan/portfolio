import React from 'react'
import './App.css'
import './pages/pages.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Work from './pages/Work'
import Learning from './pages/Learning'
import Connect from './pages/Connect'
import { motion } from 'framer-motion'
import Nav from './components/Nav'
import CustomCursor from './components/CustomCursor'

function App() {
  return (
    <BrowserRouter>
      <CustomCursor />
      <header>
        <Nav />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/connect" element={<Connect />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
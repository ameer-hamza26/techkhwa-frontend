import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import CoreValues from './pages/CoreValues'
import Programs from './pages/Programs'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <NavBar />
        
        {/* Main Content */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/core-values" element={<CoreValues />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  )
}

export default App

import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img 
                src="/logoo.png" 
                alt="Techkhwa Logo" 
                className="h-20 w-18 hover:opacity-80 transition-opacity duration-200"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`nav-link ${isActive('/') ? 'nav-link-active' : ''}`}>Home</Link>
            <Link to="/about" className={`nav-link ${isActive('/about') ? 'nav-link-active' : ''}`}>About Us</Link>
            <Link to="/core-values" className={`nav-link ${isActive('/core-values') ? 'nav-link-active' : ''}`}>Core Values</Link>
            <Link to="/programs" className={`nav-link ${isActive('/programs') ? 'nav-link-active' : ''}`}>Programs & Courses</Link>
            <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'nav-link-active' : ''}`}>Contact</Link>
            <Link to="/faq" className={`nav-link ${isActive('/faq') ? 'nav-link-active' : ''}`}>FAQ</Link>
            <button className="btn-primary">Get Started</button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-blue-600 focus:outline-none focus:text-blue-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50 rounded-lg mt-2">
              <Link to="/" className={`block px-3 py-2 rounded-md transition-colors ${isActive('/') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'}`} onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/about" className={`block px-3 py-2 rounded-md transition-colors ${isActive('/about') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'}`} onClick={() => setIsMenuOpen(false)}>About Us</Link>
              <Link to="/core-values" className={`block px-3 py-2 rounded-md transition-colors ${isActive('/core-values') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'}`} onClick={() => setIsMenuOpen(false)}>Core Values</Link>
              <Link to="/programs" className={`block px-3 py-2 rounded-md transition-colors ${isActive('/programs') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'}`} onClick={() => setIsMenuOpen(false)}>Programs & Courses</Link>
              <Link to="/contact" className={`block px-3 py-2 rounded-md transition-colors ${isActive('/contact') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'}`} onClick={() => setIsMenuOpen(false)}>Contact</Link>
              <Link to="/faq" className={`block px-3 py-2 rounded-md transition-colors ${isActive('/faq') ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'}`} onClick={() => setIsMenuOpen(false)}>FAQ</Link>
              <div className="px-3 py-2">
                <button className="btn-primary w-full">Get Started</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default NavBar

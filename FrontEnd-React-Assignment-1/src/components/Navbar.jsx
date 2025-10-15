import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const toggleProfile = () => {
    setIsProfileOpen((prev) => !prev)
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🚀</span>
          <span className="logo-text">DigitalPro</span>
        </Link>

        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/dashboard" 
            className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Dashboard
          </Link>
          <Link 
            to="/services" 
            className={`nav-link ${isActive('/services') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Services
          </Link>
          <Link 
            to="/tools" 
            className={`nav-link ${isActive('/tools') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            SEO Tools
          </Link>
          <Link 
            to="/about" 
            className={`nav-link ${isActive('/about') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link 
            to="/contact" 
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
          <Link 
            to="/register" 
            className={`nav-link ${isActive('/register') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Register
          </Link>
          <Link to="/register" className="nav-cta-btn">
            Register
          </Link>
        </div>

        <div className="nav-right">
          <div className={`profile ${isProfileOpen ? 'open' : ''}`} onClick={toggleProfile}>
            <div className="avatar" aria-label="User profile">DP</div>
            <div className="profile-caret">▾</div>
            <div className={`profile-dropdown ${isProfileOpen ? 'show' : ''}`}>
              <Link to="/dashboard" className="dropdown-item" onClick={() => setIsProfileOpen(false)}>Dashboard</Link>
              <Link to="/services" className="dropdown-item" onClick={() => setIsProfileOpen(false)}>Services</Link>
              <Link to="/about" className="dropdown-item" onClick={() => setIsProfileOpen(false)}>About</Link>
              <Link to="/contact" className="dropdown-item" onClick={() => setIsProfileOpen(false)}>Contact</Link>
            </div>
          </div>

          <div className={`nav-toggle ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

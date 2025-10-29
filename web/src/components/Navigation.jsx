import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (path) => location.pathname === path

  return (
    <nav className={`navigation ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🏥</span>
          <span className="logo-text">HealthMonitor</span>
        </Link>
        <ul className="nav-links">
          <li><Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
          <li><Link to="/features" className={isActive('/features') ? 'active' : ''}>Features</Link></li>
          <li><Link to="/how-it-works" className={isActive('/how-it-works') ? 'active' : ''}>How It Works</Link></li>
          <li><Link to="/tracker" className={isActive('/tracker') ? 'active' : ''}>Tracker</Link></li>
        </ul>
        <Link to="/tracker" className="nav-cta-link">
          <button className="nav-cta">
            Get Started
          </button>
        </Link>
      </div>
    </nav>
  )
}

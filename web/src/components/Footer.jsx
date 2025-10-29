import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">🏥</span>
              <span className="logo-text">HealthMonitor</span>
            </div>
            <p className="footer-tagline">
              Your personal health tracking companion. Monitor, analyze, and improve your vitals.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/features">Features</Link></li>
                <li><Link to="/how-it-works">How It Works</Link></li>
                <li><Link to="/tracker">Health Tracker</Link></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Health Resources</h4>
              <ul>
                <li><a href="https://www.who.int" target="_blank" rel="noopener noreferrer">WHO Guidelines</a></li>
                <li><a href="https://www.heart.org" target="_blank" rel="noopener noreferrer">American Heart Association</a></li>
                <li><Link to="/tracker">Blood Pressure Info</Link></li>
                <li><Link to="/tracker">Temperature Guide</Link></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>About</h4>
              <ul>
                <li><Link to="/">Privacy Policy</Link></li>
                <li><Link to="/">Terms of Service</Link></li>
                <li><Link to="/">Medical Disclaimer</Link></li>
                <li><Link to="/">Contact Us</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 HealthMonitor. All rights reserved. Made with ❤️ for better health.</p>
          <div className="footer-social">
            <span>Stay Healthy 🌟</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

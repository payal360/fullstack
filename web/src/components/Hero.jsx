import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-badge">
          <span>🎯</span>
          <span>Professional Health Monitoring</span>
        </div>
        <h1 className="hero-title">
          Monitor Your Health <br />
          <span className="gradient-text">Anytime, Anywhere</span>
        </h1>
        <p className="hero-description">
          Track your blood pressure and body temperature with instant health insights. 
          Get real-time warnings and recommendations based on medical guidelines.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => navigate('/tracker')}>
            Start Monitoring
            <span className="btn-icon">→</span>
          </button>
          <button className="btn-secondary" onClick={() => navigate('/features')}>
            Learn More
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Free</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">2</div>
            <div className="stat-label">Key Metrics</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Available</div>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="floating-card card-1">
          <div className="card-icon">🩺</div>
          <div className="card-text">BP: 120/80</div>
          <div className="card-status green">Normal</div>
        </div>
        <div className="floating-card card-2">
          <div className="card-icon">🌡️</div>
          <div className="card-text">36.6°C</div>
          <div className="card-status green">Healthy</div>
        </div>
        <div className="floating-card card-3">
          <div className="card-icon">✅</div>
          <div className="card-text">All systems good</div>
        </div>
      </div>
    </section>
  )
}

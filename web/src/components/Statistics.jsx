import React from 'react'

export default function Statistics() {
  return (
    <section className="statistics">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-icon">🩺</div>
            <div className="stat-value">120/80</div>
            <div className="stat-label">Ideal Blood Pressure</div>
            <div className="stat-desc">Target for optimal cardiovascular health</div>
          </div>
          <div className="stat-box">
            <div className="stat-icon">🌡️</div>
            <div className="stat-value">36.6°C</div>
            <div className="stat-label">Average Body Temp</div>
            <div className="stat-desc">Normal healthy body temperature</div>
          </div>
          <div className="stat-box">
            <div className="stat-icon">⚠️</div>
            <div className="stat-value">140/90</div>
            <div className="stat-label">Hypertension Threshold</div>
            <div className="stat-desc">When to consult your doctor</div>
          </div>
          <div className="stat-box">
            <div className="stat-icon">🚨</div>
            <div className="stat-value">180/120</div>
            <div className="stat-label">Emergency Level</div>
            <div className="stat-desc">Seek immediate medical attention</div>
          </div>
        </div>

        <div className="disclaimer">
          <div className="disclaimer-icon">⚕️</div>
          <div className="disclaimer-content">
            <h3>Medical Disclaimer</h3>
            <p>
              This tool provides general health information based on standard medical guidelines. 
              It is not a substitute for professional medical advice, diagnosis, or treatment. 
              Always seek the advice of your physician or other qualified health provider with any 
              questions you may have regarding a medical condition. Never disregard professional 
              medical advice or delay in seeking it because of something you have read on this website.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

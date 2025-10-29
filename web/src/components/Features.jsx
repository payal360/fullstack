import React from 'react'

export default function Features() {
  const features = [
    {
      icon: '⚡',
      title: 'Instant Analysis',
      description: 'Get immediate health insights based on your vital signs with AI-powered recommendations.'
    },
    {
      icon: '🎯',
      title: 'Accurate Thresholds',
      description: 'Medical-grade thresholds based on WHO and AHA guidelines for reliable assessments.'
    },
    {
      icon: '📊',
      title: 'Track History',
      description: 'Monitor trends over time with detailed history and visual charts of your health data.'
    },
    {
      icon: '⚠️',
      title: 'Smart Warnings',
      description: 'Receive instant alerts for abnormal readings with actionable health recommendations.'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Access from any device - desktop, tablet, or mobile with a seamless experience.'
    },
    {
      icon: '🔒',
      title: 'Privacy First',
      description: 'All data stays in your browser. No accounts required, no data collection.'
    }
  ]

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Why Choose HealthMonitor?</h2>
          <p className="section-description">
            Professional-grade health monitoring tools at your fingertips
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

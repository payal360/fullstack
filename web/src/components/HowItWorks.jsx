import React from 'react'

export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Enter Your Vitals',
      description: 'Input your systolic and diastolic blood pressure readings along with your body temperature.',
      icon: '📝'
    },
    {
      number: '2',
      title: 'Get Instant Analysis',
      description: 'Our system analyzes your data against medical guidelines and generates a comprehensive report.',
      icon: '🔍'
    },
    {
      number: '3',
      title: 'Receive Recommendations',
      description: 'Get personalized health insights, warnings for abnormal readings, and actionable advice.',
      icon: '💡'
    },
    {
      number: '4',
      title: 'Track Your Progress',
      description: 'Monitor your health trends over time and see how your vitals improve with lifestyle changes.',
      icon: '📈'
    }
  ]

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">How It Works</h2>
          <p className="section-description">
            Simple, fast, and accurate health monitoring in 4 easy steps
          </p>
        </div>
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
              {index < steps.length - 1 && <div className="step-connector">→</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

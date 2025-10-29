import React, { useState, useEffect } from 'react'
import { healthAPI } from '../services/api'

const parseNumber = (v) => {
  const n = parseFloat(v)
  return Number.isFinite(n) ? n : null
}

export default function HealthTracker() {
  const [systolic, setSystolic] = useState('')
  const [diastolic, setDiastolic] = useState('')
  const [temperature, setTemperature] = useState('')
  const [message, setMessage] = useState(null)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [apiConnected, setApiConnected] = useState(false)

  // Check API connection on mount
  useEffect(() => {
    checkAPIConnection()
    loadHistory()
  }, [])

  const checkAPIConnection = async () => {
    try {
      await healthAPI.healthCheck()
      setApiConnected(true)
    } catch (error) {
      setApiConnected(false)
      console.error('API not connected:', error)
    }
  }

  const loadHistory = async () => {
    try {
      const response = await healthAPI.getAllReadings(5)
      if (response.success) {
        setHistory(response.data)
      }
    } catch (error) {
      console.error('Error loading history:', error)
    }
  }

  const evaluate = async (e) => {
    e.preventDefault()
    setLoading(true)

    const sys = parseNumber(systolic)
    const dia = parseNumber(diastolic)
    const temp = parseNumber(temperature)

    if (sys == null || dia == null || temp == null) {
      setMessage({ type: 'error', text: 'Please enter valid numbers for all fields.' })
      setLoading(false)
      return
    }

    const warnings = []
    let severity = 'ok'

    // Temperature analysis
    if (temp >= 38) {
      warnings.push('🌡️ Fever detected (≥38°C). Consider taking fever-reducing medication and consult a doctor if it persists.')
      severity = 'warn'
    } else if (temp >= 37.5) {
      warnings.push('🌡️ Low-grade fever (37.5-37.9°C). Monitor closely and stay hydrated.')
      severity = 'warn'
    } else if (temp < 35) {
      warnings.push('🌡️ Hypothermia risk (< 35°C). Seek immediate medical attention.')
      severity = 'error'
    }

    // Blood pressure analysis
    if (sys >= 180 || dia >= 120) {
      warnings.push('🚨 HYPERTENSIVE CRISIS! Seek emergency medical care immediately.')
      severity = 'error'
    } else if (sys >= 140 || dia >= 90) {
      warnings.push('⚠️ High blood pressure detected (Stage 2 Hypertension). Consult your doctor soon.')
      severity = 'warn'
    } else if (sys >= 130 || dia >= 80) {
      warnings.push('⚠️ Elevated blood pressure (Stage 1 Hypertension). Consider lifestyle modifications.')
      severity = 'warn'
    } else if (sys < 90 || dia < 60) {
      warnings.push('⚠️ Low blood pressure (Hypotension). You may experience dizziness. Consult a doctor if symptomatic.')
      severity = 'warn'
    }

    const result = {
      type: severity,
      text: warnings.length === 0 
        ? '✅ All vitals are within normal ranges! Keep maintaining a healthy lifestyle.' 
        : warnings.join(' ')
    }

    setMessage(result)

    // Save to backend if API is connected
    if (apiConnected) {
      try {
        const readingData = {
          systolic: sys,
          diastolic: dia,
          temperature: temp,
          status: severity,
          warnings: warnings,
          userId: 'anonymous'
        }

        const response = await healthAPI.createReading(readingData)
        
        if (response.success) {
          // Reload history to show new reading
          await loadHistory()
        }
      } catch (error) {
        console.error('Error saving reading:', error)
        // Still show the result even if save fails
      }
    } else {
      // Fallback to local history if API is not connected
      const entry = {
        _id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        systolic: sys,
        diastolic: dia,
        temperature: temp,
        status: severity
      }
      setHistory([entry, ...history.slice(0, 4)])
    }

    setLoading(false)
  }

  const onClear = () => {
    setSystolic('')
    setDiastolic('')
    setTemperature('')
    setMessage(null)
  }

  return (
    <section id="tracker" className="tracker-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Health Tracker</h2>
          <p className="section-description">
            Enter your current vitals to get instant health insights
            {apiConnected && <span className="api-status"> • 🟢 Backend Connected</span>}
            {!apiConnected && <span className="api-status"> • 🔴 Offline Mode</span>}
          </p>
        </div>
        
        <div className="tracker-layout">
          <div className="tracker-main">
            <form className="tracker-card" onSubmit={evaluate}>
              <div className="form-group">
                <label>
                  <span className="label-icon">🩺</span>
                  <span className="label-text">Systolic Blood Pressure</span>
                  <span className="label-unit">mm Hg</span>
                </label>
                <input 
                  type="number" 
                  value={systolic} 
                  onChange={e => setSystolic(e.target.value)} 
                  placeholder="120" 
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>
                  <span className="label-icon">💉</span>
                  <span className="label-text">Diastolic Blood Pressure</span>
                  <span className="label-unit">mm Hg</span>
                </label>
                <input 
                  type="number" 
                  value={diastolic} 
                  onChange={e => setDiastolic(e.target.value)} 
                  placeholder="80" 
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>
                  <span className="label-icon">🌡️</span>
                  <span className="label-text">Body Temperature</span>
                  <span className="label-unit">°C</span>
                </label>
                <input 
                  type="number" 
                  step="0.1"
                  value={temperature} 
                  onChange={e => setTemperature(e.target.value)} 
                  placeholder="36.6" 
                  className="form-input"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? '⏳ Analyzing...' : '📊 Analyze Health'}
                </button>
                <button type="button" onClick={onClear} className="btn-secondary" disabled={loading}>
                  🔄 Clear
                </button>
              </div>

              {message && (
                <div className={`result-message ${message.type}`}>
                  {message.text}
                </div>
              )}
            </form>

            <div className="info-cards">
              <div className="info-card">
                <h4>Normal Blood Pressure</h4>
                <p>Systolic: &lt; 120 mm Hg</p>
                <p>Diastolic: &lt; 80 mm Hg</p>
              </div>
              <div className="info-card">
                <h4>Normal Temperature</h4>
                <p>Range: 36.1°C - 37.2°C</p>
                <p>Average: 36.6°C</p>
              </div>
            </div>
          </div>

          {history.length > 0 && (
            <div className="tracker-sidebar">
              <h3 className="sidebar-title">Recent Readings</h3>
              <div className="history-list">
                {history.map((entry, index) => (
                  <div key={entry._id || index} className="history-item">
                    <div className="history-time">{new Date(entry.timestamp).toLocaleString()}</div>
                    <div className="history-data">
                      <span>BP: {entry.systolic}/{entry.diastolic}</span>
                      <span>Temp: {entry.temperature}°C</span>
                    </div>
                    <div className={`history-status ${entry.status}`}>
                      {entry.status === 'ok' ? '✅' : entry.status === 'warn' ? '⚠️' : '🚨'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
